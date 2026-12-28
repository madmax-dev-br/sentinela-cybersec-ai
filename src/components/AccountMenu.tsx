import React, { useEffect, useRef, useState } from 'react';
import { CircleCheck, CloudAlert, CircleUserRound, LoaderCircle } from 'lucide-react';
import { CloudSync } from '../cloud/useCloudSync';

interface AccountMenuProps {
  cloud: CloudSync;
  onSignedOut: () => void;
}

const POPUP_CLOSED = ['auth/popup-closed-by-user', 'auth/cancelled-popup-request', 'auth/user-cancelled'];

function explain(error: unknown): string | null {
  const code = (error as { code?: string }).code ?? '';
  if (POPUP_CLOSED.includes(code)) return null;
  if (code === 'auth/popup-blocked') return 'O navegador bloqueou a janela do Google. Permita janelas deste site e tente de novo.';
  if (code === 'auth/network-request-failed') return 'Sem conexão com o Google. Confira a internet e tente de novo.';
  return 'Não deu certo agora. Seu progresso continua salvo neste navegador. Tente de novo em alguns minutos.';
}

export const AccountMenu: React.FC<AccountMenuProps> = ({ cloud, onSignedOut }) => {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [confirmErase, setConfirmErase] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => !boxRef.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!cloud.available) return null;

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    setMessage(null);
    try {
      await action();
    } catch (error) {
      setMessage(explain(error));
    } finally {
      setBusy(false);
    }
  };

  const { user, status } = cloud;
  const quiet = 'text-[15px] text-link hover:underline cursor-pointer disabled:opacity-50';

  return (
    <div ref={boxRef} className="relative">
      <button
        ref={buttonRef}
        onClick={() => {
          cloud.prepare();
          setMessage(null);
          setConfirmErase(false);
          setOpen((o) => !o);
        }}
        aria-expanded={open}
        aria-label={user ? `Conta de ${user.name || user.email}` : 'Entrar na conta'}
        className="h-10 px-3 text-[15px] font-bold text-ink hover:bg-track inline-flex items-center gap-2 cursor-pointer"
      >
        {user && status === 'error' ? <CloudAlert className="w-5 h-5 text-warn" /> : <CircleUserRound className="w-5 h-5" />}
        <span className="hidden sm:inline max-w-28 truncate">{user ? user.name.split(' ')[0] || 'Conta' : 'Entrar'}</span>
      </button>

      {open && (
        <div className="fixed inset-x-4 top-[4.25rem] sm:absolute sm:left-auto sm:right-0 sm:top-12 sm:w-84 z-50 max-h-[calc(100dvh-5rem)] overflow-y-auto panel p-5 space-y-4 shadow-xl">
          {user ? (
            <>
              <div>
                <p className="text-base font-bold text-ink break-words">{user.name || 'Sua conta'}</p>
                <p className="text-sm text-soft break-all">{user.email}</p>
              </div>
              <div className="text-[15px] text-body flex items-start gap-2" role="status">
                {status === 'error' ? (
                  <>
                    <CloudAlert className="w-5 h-5 text-warn shrink-0" />
                    <span>
                      Não consegui salvar na nuvem. O progresso está guardado neste navegador.{' '}
                      <button className={quiet} onClick={() => void cloud.retry()}>Tentar de novo</button>
                    </span>
                  </>
                ) : status === 'syncing' ? (
                  <><LoaderCircle className="w-5 h-5 text-link shrink-0 animate-spin" /> Salvando seu progresso</>
                ) : (
                  <><CircleCheck className="w-5 h-5 text-ok shrink-0" /> Progresso salvo na sua conta</>
                )}
              </div>
              <div className="pt-4 border-t border-line space-y-3">
                <button
                  disabled={busy}
                  onClick={() =>
                    run(async () => {
                      if (await cloud.signOut()) {
                        setOpen(false);
                        onSignedOut();
                      } else setMessage('Não saí da conta, porque ainda há progresso sem salvar. Confira a internet e tente de novo.');
                    })
                  }
                  className="w-full px-4 py-2.5 bg-surface border border-line-strong hover:bg-track text-ink text-base font-medium cursor-pointer disabled:opacity-50"
                >
                  Sair
                </button>
                <p className="text-sm text-soft">Ao sair, o progresso some deste navegador e continua na sua conta. Uma prova pausada e o último gabarito são apagados.</p>
                {confirmErase ? (
                  <div className="p-4 rounded-xl bg-bad-bg border border-bad-line space-y-3">
                    <p className="text-[15px] text-ink">Apagar da nuvem sua conta e seu progresso? Não dá para desfazer. O que está neste navegador fica.</p>
                    <div className="flex flex-wrap gap-3">
                      <button
                        disabled={busy}
                        onClick={() =>
                          run(async () => {
                            await cloud.eraseCloud();
                            setConfirmErase(false);
                            setMessage('Conta e progresso apagados da nuvem.');
                          })
                        }
                        className="px-4 py-2 bg-bad-fill text-white text-[15px] font-bold cursor-pointer disabled:opacity-50"
                      >
                        Apagar da nuvem
                      </button>
                      <button onClick={() => setConfirmErase(false)} className={quiet}>Cancelar</button>
                    </div>
                  </div>
                ) : (
                  <button onClick={() => setConfirmErase(true)} className={quiet}>Apagar meus dados da nuvem</button>
                )}
              </div>
            </>
          ) : (
            <>
              <p className="text-base font-bold text-ink">Leve seu progresso para qualquer aparelho</p>
              <p className="text-[15px] text-body leading-relaxed">
                Entre com o Google para salvar aulas, flashcards e notas na sua conta. O que você já fez neste navegador vai junto.
              </p>
              <button
                disabled={busy || status === 'loading' || status === 'off'}
                onClick={() => run(cloud.signIn)}
                className="w-full px-4 py-3 bg-white border border-[#747775] text-[#1f1f1f] text-base font-medium inline-flex items-center justify-center gap-3 cursor-pointer disabled:opacity-60"
              >
                <svg viewBox="0 0 48 48" className="w-5 h-5" aria-hidden="true">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                </svg>
                Entrar com o Google
              </button>
              <p className="text-sm text-soft leading-relaxed">
                O curso recebe seu nome, e-mail e foto do Google e guarda seu progresso no Firebase, do Google. Você pode apagar tudo por este menu. Entrar é opcional. Ao entrar, você
                concorda com o uso descrito no{' '}
                <a href="#privacidade" onClick={() => setOpen(false)} className="text-link underline underline-offset-2">Aviso de privacidade</a>.
              </p>
            </>
          )}
          {message && <p role="alert" className="text-[15px] text-ink p-3 rounded-lg bg-warn-bg border border-warn-line">{message}</p>}
          {!user && status === 'error' && !message && (
            <p role="alert" className="text-[15px] text-ink">
              Não consegui carregar o login. <button className={quiet} onClick={cloud.prepare}>Tentar de novo</button>
            </p>
          )}
        </div>
      )}
    </div>
  );
};
