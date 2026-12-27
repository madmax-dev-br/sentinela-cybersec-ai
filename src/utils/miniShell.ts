/**
 * Shell didático: um sistema de arquivos em memória e um subconjunto fiel das ferramentas GNU,
 * com pipes, aspas e curingas. Nada sai do navegador.
 */
export interface ShellNode {
  dir?: Record<string, ShellNode>;
  text?: string;
  mode: number;
  owner: string;
}

export interface ShellState {
  cwd: string;
  root: ShellNode;
}

export interface ShellOutput {
  out: string;
  err: string;
  state: ShellState;
  clear?: boolean;
}

export const SHELL_USER = 'aluno';
export const SHELL_HOME = '/home/aluno';

const COMMANDS =
  'ls  cd  pwd  cat  head  tail  grep  sort  uniq  cut  awk  sed  wc  find  chmod  echo  whoami  clear  help';

class ShellError extends Error {}

const fail = (cmd: string, msg: string): never => {
  throw new ShellError(`${cmd}: ${msg}`);
};

export function resolvePath(cwd: string, target: string): string {
  const expanded = target === '~' || target.startsWith('~/') ? SHELL_HOME + target.slice(1) : target;
  const stack: string[] = [];
  for (const part of (expanded.startsWith('/') ? expanded : `${cwd}/${expanded}`).split('/')) {
    if (part === '..') stack.pop();
    else if (part && part !== '.') stack.push(part);
  }
  return '/' + stack.join('/');
}

export function getNode(root: ShellNode, path: string): ShellNode | undefined {
  return path
    .split('/')
    .filter(Boolean)
    .reduce<ShellNode | undefined>(
      (node, part) => (node?.dir && Object.hasOwn(node.dir, part) ? node.dir[part] : undefined),
      root
    );
}

const canRead = (n: ShellNode) => (n.mode & (n.owner === SHELL_USER ? 0o400 : 0o004)) !== 0;
const byName = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);
const lines = (text: string) => (text === '' ? [] : text.replace(/\n$/, '').split('\n'));
const join = (items: string[]) => (items.length ? items.join('\n') + '\n' : '');

function globRegex(glob: string): RegExp {
  const body = glob.replace(/[.+^${}()|\\]/g, '\\$&').replace(/\*/g, '[^/]*').replace(/\?/g, '[^/]');
  return new RegExp(`^${body}$`);
}

interface Token {
  text: string;
  glob: boolean;
}

/** Separa a linha em comandos de um pipeline. Aspas protegem espaços, `|` e curingas. */
function tokenize(line: string): Token[][] {
  const pipeline: Token[][] = [[]];
  let text = '';
  let open = false;
  let glob = false;
  const push = () => {
    if (open) pipeline[pipeline.length - 1].push({ text, glob });
    text = '';
    open = false;
    glob = false;
  };
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === "'" || c === '"') {
      open = true;
      let j = i + 1;
      for (; j < line.length && line[j] !== c; j++) {
        if (c === '"' && line[j] === '\\' && '"\\$`'.includes(line[j + 1] ?? ' ')) j++;
        text += line[j];
      }
      if (j >= line.length) fail('shell', 'aspas abertas e não fechadas');
      i = j;
    } else if (c === '\\' && i + 1 < line.length) {
      text += line[++i];
      open = true;
    } else if (c === ' ' || c === '\t') {
      push();
    } else if (c === '|') {
      push();
      if (line[i + 1] === '|') fail('shell', '|| não está disponível neste laboratório');
      pipeline.push([]);
    } else if (line.startsWith('2>/dev/null', i) && !open) {
      i += '2>/dev/null'.length - 1;
      pipeline[pipeline.length - 1].push({ text: '\0silent', glob: false });
    } else if ('><;&`'.includes(c) || (c === '$' && line[i + 1] === '(')) {
      fail('shell', `"${c}" não está disponível neste laboratório. Use um comando por linha e pipes`);
    } else {
      if (c === '*' || c === '?') glob = true;
      text += c;
      open = true;
    }
  }
  push();
  return pipeline;
}

function expand(token: Token, state: ShellState): string[] {
  if (!token.glob) {
    return [token.text === '~' || token.text.startsWith('~/') ? SHELL_HOME + token.text.slice(1) : token.text];
  }
  const slash = token.text.lastIndexOf('/');
  const prefix = token.text.slice(0, slash + 1);
  const pattern = token.text.slice(slash + 1);
  const dir = getNode(state.root, resolvePath(state.cwd, prefix || '.'))?.dir;
  const re = globRegex(pattern);
  const found = Object.keys(dir ?? {})
    .filter((n) => re.test(n) && (pattern.startsWith('.') || !n.startsWith('.')))
    .sort(byName);
  return found.length ? found.map((n) => prefix + n) : [token.text];
}

/** Lê opções curtas agrupadas; `withValue` lista as que recebem argumento. */
function options(cmd: string, args: string[], flags: string, withValue = '') {
  const opts: Record<string, string | true> = {};
  const rest: string[] = [];
  let end = false;
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (end || a === '-' || !a.startsWith('-')) {
      rest.push(a);
      continue;
    }
    if (a === '--') {
      end = true;
      continue;
    }
    if ((cmd === 'head' || cmd === 'tail') && /^-\d+$/.test(a)) {
      opts.n = a.slice(1);
      continue;
    }
    for (let j = 1; j < a.length; j++) {
      const f = a[j];
      if (withValue.includes(f)) {
        const value = a.slice(j + 1) || args[++i];
        if (value === undefined) fail(cmd, `a opção -${f} precisa de um valor`);
        opts[f] = value;
        break;
      }
      if (!flags.includes(f)) fail(cmd, `a opção "${a}" não existe ou não está disponível neste laboratório`);
      opts[f] = true;
    }
  }
  return { opts, rest };
}

/** Converte expressão básica do grep/sed (em que `+?|(){}` são literais) para a sintaxe do JavaScript. */
function toRegex(cmd: string, source: string, extended: boolean, flags = ''): RegExp {
  let src = source;
  if (!extended) {
    src = source.replace(/\\?[+?|(){}]/g, (m) => (m.length === 2 ? m[1] : `\\${m}`));
  }
  src = src
    .replace(/\[:digit:\]/g, '0-9')
    .replace(/\[:alpha:\]/g, 'A-Za-z')
    .replace(/\[:alnum:\]/g, 'A-Za-z0-9')
    .replace(/\[:space:\]/g, '\\s');
  try {
    return new RegExp(src, flags);
  } catch {
    return fail(cmd, `expressão regular inválida: ${source}`);
  }
}

const RWX = ['---', '--x', '-w-', '-wx', 'r--', 'r-x', 'rw-', 'rwx'];
const modeText = (n: ShellNode) =>
  (n.dir ? 'd' : '-') + RWX[(n.mode >> 6) & 7] + RWX[(n.mode >> 3) & 7] + RWX[n.mode & 7];

function parseMode(cmd: string, spec: string, current: number): number {
  if (/^[0-7]{3,4}$/.test(spec)) return parseInt(spec, 8) & 0o777;
  let mode = current;
  for (const clause of spec.split(',')) {
    const m = /^([ugoa]*)([+=-])([rwx]*)$/.exec(clause);
    if (!m) return fail(cmd, `modo inválido: "${spec}"`);
    const who = !m[1] || m[1].includes('a') ? 'ugo' : m[1];
    const bits = (m[3].includes('r') ? 4 : 0) | (m[3].includes('w') ? 2 : 0) | (m[3].includes('x') ? 1 : 0);
    for (const w of who) {
      const shift = w === 'u' ? 6 : w === 'g' ? 3 : 0;
      if (m[2] === '+') mode |= bits << shift;
      else if (m[2] === '-') mode &= ~(bits << shift);
      else mode = (mode & ~(7 << shift)) | (bits << shift);
    }
  }
  return mode;
}

function awk(program: string, sep: string | undefined, input: string[]): string[] {
  const m = /^\s*(?:\/((?:\\.|[^/])+)\/|\$(\d+|NF)\s*(==|!=|~)\s*(?:"([^"]*)"|\/((?:\\.|[^/])+)\/|(\d+)))?\s*(?:\{\s*print\s*([^}]*?)\s*;?\s*\})?\s*$/.exec(program);
  if (!m || !program.trim()) return fail('awk', 'neste laboratório use a forma \'/filtro/ {print $1, $2}\'');
  const parts = (m[7] ?? '').match(/"[^"]*"|\$\(NF-\d+\)|\$NF|\$\d+|,|NF|NR/g) ?? [];
  if (parts.join('') !== (m[7] ?? '').replace(/\s+(?=(?:[^"]*"[^"]*")*[^"]*$)/g, '')) {
    fail('awk', `não entendi "print ${m[7]}"`);
  }
  const out: string[] = [];
  input.forEach((line, idx) => {
    const f = sep && sep !== ' ' ? line.split(sep.length === 1 ? sep : new RegExp(sep)) : line.trim().split(/\s+/).filter(Boolean);
    const field = (ref: string) => (ref === '0' ? line : ref.startsWith('(') ? f[f.length - 1 - Number(ref.slice(4, -1))] ?? '' : ref === 'NF' ? f[f.length - 1] ?? line : f[Number(ref) - 1] ?? '');
    if (m[1] !== undefined && !toRegex('awk', m[1], true).test(line)) return;
    if (m[2] !== undefined) {
      const value = field(m[2]);
      const ok = m[3] === '~' ? toRegex('awk', m[5] ?? m[4] ?? m[6], true).test(value) : (value === (m[4] ?? m[6])) === (m[3] === '==');
      if (!ok) return;
    }
    out.push(
      parts.length === 0
        ? line
        : parts
            .map((p) => (p === ',' ? ' ' : p === 'NF' ? String(f.length) : p === 'NR' ? String(idx + 1) : p[0] === '"' ? p.slice(1, -1) : field(p.slice(1))))
            .join('')
    );
  });
  return out;
}

function runOne(cmd: string, args: string[], stdin: string | null, state: ShellState): { out: string; err: string; state: ShellState; clear?: boolean } {
  const errs: string[] = [];
  const done = (out: string, next = state) => ({ out, err: join(errs), state: next });

  const read = (names: string[]): { name: string; text: string }[] => {
    if (names.length === 0) {
      if (stdin === null) fail(cmd, 'informe um arquivo ou use um pipe');
      return [{ name: '(standard input)', text: stdin ?? '' }];
    }
    return names.flatMap((name) => {
      if (name === '-') return [{ name, text: stdin ?? '' }];
      const node = getNode(state.root, resolvePath(state.cwd, name));
      if (!node) errs.push(`${cmd}: ${name}: arquivo ou diretório não encontrado`);
      else if (node.dir) errs.push(`${cmd}: ${name}: é um diretório`);
      else if (!canRead(node)) errs.push(`${cmd}: ${name}: permissão negada`);
      else return [{ name, text: node.text ?? '' }];
      return [];
    });
  };
  const allLines = (names: string[]) => read(names).flatMap((f) => lines(f.text));

  switch (cmd) {
    case 'help':
      return done(`Comandos: ${COMMANDS}\nLigue comandos com |. Use Tab para completar e as setas para repetir.\n`);
    case 'clear':
      return { ...done(''), clear: true };
    case 'whoami':
      return done(`${SHELL_USER}\n`);
    case 'pwd':
      return done(`${state.cwd}\n`);
    case 'echo':
      return done(`${args.join(' ')}\n`);

    case 'cd': {
      const path = resolvePath(state.cwd, args[0] ?? '~');
      const node = getNode(state.root, path);
      if (!node) fail('cd', `${args[0]}: diretório não encontrado`);
      if (!node!.dir) fail('cd', `${args[0]}: não é um diretório`);
      return done('', { ...state, cwd: path });
    }

    case 'ls': {
      const { opts, rest } = options(cmd, args, 'laAh1R');
      const show = (name: string, node: ShellNode) =>
        opts.l
          ? `${modeText(node)} ${node.owner.padEnd(5)} ${String(node.dir ? 4096 : new TextEncoder().encode(node.text ?? '').length).padStart(6)} ${name}`
          : name;
      const targets = rest.length ? rest : ['.'];
      const files: string[] = [];
      const blocks: string[] = [];
      for (const t of targets) {
        const node = getNode(state.root, resolvePath(state.cwd, t));
        if (!node) errs.push(`ls: ${t}: arquivo ou diretório não encontrado`);
        else if (!node.dir) files.push(show(t, node));
        else if (!canRead(node)) errs.push(`ls: ${t}: permissão negada`);
        else {
          const names = Object.keys(node.dir).filter((n) => opts.a || opts.A || !n.startsWith('.')).sort(byName);
          const list = names.map((n) => show(n, node.dir![n]));
          if (opts.a) list.unshift(show('.', node), show('..', node));
          blocks.push((targets.length > 1 ? `${t}:\n` : '') + join(list));
        }
      }
      return done([...(files.length ? [join(files)] : []), ...blocks].join('\n'));
    }

    case 'cat': {
      const { opts, rest } = options(cmd, args, 'n');
      const text = read(rest).map((f) => f.text).join('');
      return done(opts.n ? join(lines(text).map((l, i) => `${String(i + 1).padStart(6)}\t${l}`)) : text);
    }

    case 'head':
    case 'tail': {
      const { opts, rest } = options(cmd, args, '', 'n');
      const n = Number(opts.n ?? 10);
      if (!Number.isInteger(n) || n < 0) fail(cmd, `número de linhas inválido: ${opts.n}`);
      const all = allLines(rest);
      return done(join(cmd === 'head' ? all.slice(0, n) : n === 0 ? [] : all.slice(-n)));
    }

    case 'wc': {
      const { opts, rest } = options(cmd, args, 'lwc');
      return done(
        join(
          read(rest).map((f) => {
            const nums = [
              (opts.l || !Object.keys(opts).length) && (f.text.match(/\n/g) ?? []).length,
              (opts.w || !Object.keys(opts).length) && f.text.split(/\s+/).filter(Boolean).length,
              (opts.c || !Object.keys(opts).length) && new TextEncoder().encode(f.text).length,
            ].filter((x) => x !== false && x !== undefined);
            return nums.join(' ') + (rest.length ? ` ${f.name}` : '');
          })
        )
      );
    }

    case 'grep': {
      const { opts, rest } = options(cmd, args, 'ivcnErRohlwF', 'e');
      const pattern = typeof opts.e === 'string' ? opts.e : rest.shift();
      if (pattern === undefined) return fail(cmd, 'informe o padrão a procurar');
      let source = opts.F ? pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') : toRegex(cmd, pattern, !!opts.E).source;
      if (opts.w) source = `\\b(?:${source})\\b`;
      const re = new RegExp(source, opts.i ? 'gi' : 'g');
      const recursive = !!(opts.r || opts.R);
      let names = rest;
      if (recursive) {
        const walk = (path: string): string[] => {
          const node = getNode(state.root, resolvePath(state.cwd, path));
          if (!node?.dir) return [path];
          if (!canRead(node)) {
            errs.push(`grep: ${path}: permissão negada`);
            return [];
          }
          return Object.keys(node.dir).sort(byName).flatMap((n) => walk(`${path.replace(/\/$/, '')}/${n}`));
        };
        names = (rest.length ? rest : ['.']).flatMap(walk);
        if (!names.length) return done('');
      }
      const label = (names.length > 1 || recursive) && !opts.h;
      const out: string[] = [];
      for (const f of read(names)) {
        const pre = label ? `${f.name}:` : '';
        let count = 0;
        lines(f.text).forEach((line, i) => {
          const hits = line.match(re);
          if (!!hits === !!opts.v) return;
          count++;
          if (opts.c || opts.l) return;
          const num = opts.n ? `${i + 1}:` : '';
          if (opts.o) hits?.filter(Boolean).forEach((h) => out.push(pre + num + h));
          else out.push(pre + num + line);
        });
        if (opts.l) {
          if (count) out.push(f.name);
        } else if (opts.c) out.push(pre + count);
      }
      return done(join(out));
    }

    case 'sort': {
      const { opts, rest } = options(cmd, args, 'nru', 'kt');
      const key = opts.k ? parseInt(String(opts.k), 10) : 0;
      const pick = (l: string) => (key ? (opts.t ? l.split(String(opts.t)) : l.trim().split(/\s+/)).slice(key - 1).join(' ') : l);
      const num = (l: string) => parseFloat(pick(l)) || 0;
      const cmp = (a: string, b: string) => (opts.n ? num(a) - num(b) : byName(pick(a), pick(b)));
      const sorted = allLines(rest).sort((a, b) => (cmp(a, b) || (opts.u ? 0 : byName(a, b))) * (opts.r ? -1 : 1));
      return done(join(opts.u ? sorted.filter((l, i) => i === 0 || cmp(l, sorted[i - 1]) !== 0) : sorted));
    }

    case 'uniq': {
      const { opts, rest } = options(cmd, args, 'cdu');
      const groups: [string, number][] = [];
      for (const l of allLines(rest)) {
        const last = groups[groups.length - 1];
        if (last && last[0] === l) last[1]++;
        else groups.push([l, 1]);
      }
      return done(
        join(
          groups
            .filter(([, n]) => (!opts.d || n > 1) && (!opts.u || n === 1))
            .map(([l, n]) => (opts.c ? `${String(n).padStart(7)} ${l}` : l))
        )
      );
    }

    case 'cut': {
      const { opts, rest } = options(cmd, args, '', 'dfc');
      const spec = String(opts.f ?? opts.c ?? '');
      if (!/^(\d+|\d+-\d*|-\d+)(,(\d+|\d+-\d*|-\d+))*$/.test(spec)) fail(cmd, 'informe os campos, por exemplo: cut -d: -f1');
      const wanted = (i: number) =>
        spec.split(',').some((r) => {
          const [a, b] = r.split('-');
          return r.includes('-') ? i >= Number(a || 1) && i <= Number(b || Infinity) : i === Number(r);
        });
      const sep = String(opts.d ?? '\t');
      return done(
        join(
          allLines(rest).map((l) => {
            if (opts.c) return [...l].filter((_, i) => wanted(i + 1)).join('');
            return l.includes(sep) ? l.split(sep).filter((_, i) => wanted(i + 1)).join(sep) : l;
          })
        )
      );
    }

    case 'awk': {
      const { opts, rest } = options(cmd, args, '', 'F');
      return done(join(awk(rest.shift() ?? '', opts.F as string | undefined, allLines(rest))));
    }

    case 'sed': {
      const { opts, rest } = options(cmd, args, 'nE');
      const script = rest.shift() ?? '';
      const input = allLines(rest);
      const range = /^(\d+)(?:,(\d+))?p$/.exec(script);
      if (opts.n && range) return done(join(input.slice(Number(range[1]) - 1, Number(range[2] ?? range[1]))));
      const m = /^s([/|#,])((?:\\.|(?!\1).)*)\1((?:\\.|(?!\1).)*)\1([gi]*)$/.exec(script);
      if (!m || opts.n) return fail(cmd, "neste laboratório use 's/antigo/novo/g' ou -n '2,5p'");
      const re = toRegex(cmd, m[2], !!opts.E, m[4]);
      const to = m[3].replace(/\$/g, '$$$$').replace(/\\(\d)/g, '$$$1').replace(/(\\)?&/g, (_, esc) => (esc ? '&' : '$&'));
      return done(join(input.map((l) => l.replace(re, to))));
    }

    case 'find': {
      const paths: string[] = [];
      while (args.length && !args[0].startsWith('-')) paths.push(args.shift()!);
      const tests: ((n: ShellNode, name: string) => boolean)[] = [];
      for (let i = 0; i < args.length; i += 2) {
        const v = args[i + 1];
        if (args[i] === '-print') {
          i--;
          continue;
        }
        if (v === undefined) fail(cmd, `${args[i]} precisa de um valor`);
        if (args[i] === '-name') {
          const re = globRegex(v);
          tests.push((_, name) => re.test(name));
        } else if (args[i] === '-type') tests.push((n) => (v === 'd') === !!n.dir);
        else if (args[i] === '-user') tests.push((n) => n.owner === v);
        else if (args[i] === '-perm') {
          const kind = v[0] === '-' || v[0] === '/' ? v[0] : '';
          const bits = parseMode(cmd, kind ? v.slice(1) : v, 0);
          tests.push((n) => (kind === '-' ? (n.mode & bits) === bits : kind === '/' ? (n.mode & bits) !== 0 : n.mode === bits));
        } else fail(cmd, `"${args[i]}" não está disponível neste laboratório`);
      }
      const out: string[] = [];
      const walk = (path: string, node: ShellNode) => {
        const name = path.split('/').filter(Boolean).pop() ?? '/';
        if (tests.every((t) => t(node, name))) out.push(path);
        if (!node.dir) return;
        if (!canRead(node)) {
          errs.push(`find: ${path}: permissão negada`);
          return;
        }
        for (const n of Object.keys(node.dir).sort(byName)) walk(`${path.replace(/\/$/, '')}/${n}`, node.dir[n]);
      };
      for (const p of paths.length ? paths : ['.']) {
        const node = getNode(state.root, resolvePath(state.cwd, p));
        if (node) walk(p, node);
        else errs.push(`find: ${p}: arquivo ou diretório não encontrado`);
      }
      return done(join(out));
    }

    case 'chmod': {
      const [spec, ...files] = args;
      if (!spec || !files.length) fail(cmd, 'uso: chmod MODO ARQUIVO, por exemplo: chmod o-w arquivo');
      const root = structuredClone(state.root);
      for (const f of files) {
        const node = getNode(root, resolvePath(state.cwd, f));
        if (!node) errs.push(`chmod: ${f}: arquivo ou diretório não encontrado`);
        else if (node.owner !== SHELL_USER) errs.push(`chmod: ${f}: operação não permitida, o dono é ${node.owner}`);
        else node.mode = parseMode(cmd, spec, node.mode);
      }
      return done('', { ...state, root });
    }

    default:
      return fail('shell', `${cmd}: comando não encontrado. Digite help para ver a lista`);
  }
}

export function runShell(line: string, state: ShellState): ShellOutput {
  let err = '';
  try {
    const pipeline = tokenize(line);
    if (pipeline.length === 1 && !pipeline[0].length) return { out: '', err: '', state };
    let stdin: string | null = null;
    let next = state;
    let clear = false;
    for (const tokens of pipeline) {
      const silent = tokens.some((t) => t.text === '\0silent');
      const words = tokens.filter((t) => t.text !== '\0silent').flatMap((t) => expand(t, next));
      if (!words.length) fail('shell', 'falta um comando antes ou depois do |');
      const r = runOne(words[0], words.slice(1), stdin, next);
      if (!silent) err += r.err;
      stdin = r.out;
      if (pipeline.length === 1) next = r.state;
      clear = !!r.clear;
    }
    return { out: stdin ?? '', err, state: next, clear };
  } catch (e) {
    if (e instanceof ShellError) return { out: '', err: `${err}${e.message}\n`, state };
    throw e;
  }
}

/** Completa o último termo: comando no início, caminho no resto. */
export function completeLine(line: string, state: ShellState): string {
  const start = Math.max(line.lastIndexOf(' '), line.lastIndexOf('|')) + 1;
  const word = line.slice(start);
  const slash = word.lastIndexOf('/');
  const first = /(^|\|)\s*$/.test(line.slice(0, start));
  const dir = getNode(state.root, resolvePath(state.cwd, word.slice(0, slash + 1) || '.'))?.dir ?? {};
  const base = word.slice(slash + 1);
  const pool = first && slash < 0 ? COMMANDS.split(/\s+/) : Object.keys(dir);
  const found = pool.filter((n) => n.startsWith(base) && (base || !n.startsWith('.')));
  if (!word || !found.length) return line;
  let common = found[0];
  for (const f of found) while (!f.startsWith(common)) common = common.slice(0, -1);
  const suffix = found.length > 1 ? '' : !first && dir[common]?.dir ? '/' : ' ';
  return line.slice(0, start) + word.slice(0, slash + 1) + common.replace(/ /g, '\\ ') + suffix;
}
