import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Instagram, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'error' | 'ready'>('idle');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleComposeMail = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!senderName.trim() || !messageBody.trim()) {
      setFormStatus('error');
      return;
    }

    const subject = encodeURIComponent(`Halo Sahla Aulia — Pesan dari ${senderName.trim()}`);
    const body = encodeURIComponent(
      `Halo Sahla,\n\n${messageBody.trim()}\n\nSalam,\n${senderName.trim()}`
    );

    setFormStatus('ready');
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="kontak" className="bg-[#FAF9F7] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-[#2D6A4F]">Kontak</p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#1D2420] sm:text-3xl lg:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Mari terhubung untuk kolaborasi komunikasi, konten, atau ilustrasi.
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#525E57]">
              Terbuka untuk diskusi proyek kampus, magang Humas &amp; Media Sosial, maupun proyek kreatif menggambar dan fotografi.
            </p>

            <div className="mt-8 space-y-4">
              {/* Email Card */}
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E3E6E1] bg-white p-5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F2F6F3] text-[#2D6A4F]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#525E57]">Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block truncate font-display text-base font-semibold text-[#1D2420] hover:text-[#2D6A4F] transition-colors"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E3E6E1] bg-[#FAF9F7] px-3.5 py-2 text-xs font-semibold text-[#1D2420] whitespace-nowrap shrink-0 transition-colors hover:border-[#2D6A4F] hover:bg-[#F2F6F3]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#2D6A4F]" aria-hidden="true" />
                      <span className="text-[#2D6A4F]">Email Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#525E57]" aria-hidden="true" />
                      <span>Salin Email</span>
                    </>
                  )}
                </button>
              </div>

              {/* Instagram Card */}
              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 rounded-2xl border border-[#E3E6E1] bg-white p-5 transition-colors hover:border-[#F8CED9] hover:bg-[#FDF3F5]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FDF3F5] text-[#D65A78]">
                    <Instagram className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#525E57]">Instagram</p>
                    <p className="truncate font-display text-base font-semibold text-[#1D2420]">
                      {PROFILE.instagramHandle}
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-[#525E57]" aria-hidden="true" />
              </a>

              {/* LinkedIn Card */}
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 rounded-2xl border border-[#E3E6E1] bg-white p-5 transition-colors hover:border-[#C5DACB] hover:bg-[#F2F6F3]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F2F6F3] text-[#2D6A4F]">
                    <Linkedin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#525E57]">LinkedIn</p>
                    <p className="truncate font-display text-base font-semibold text-[#1D2420]">
                      {PROFILE.linkedinLabel}
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-[#525E57]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Static-Safe Quick Message Composer */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#E3E6E1] bg-white p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold tracking-tight text-[#1D2420]">
                Kirim Pesan Singkat
              </h3>
              <p className="mt-1.5 text-sm text-[#525E57]">
                Tulis pesan Anda di sini, lalu lanjutkan langsung melalui aplikasi email Anda.
              </p>

              <form onSubmit={handleComposeMail} noValidate className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="sender-name"
                    className="block text-xs font-semibold text-[#1D2420]"
                  >
                    Nama Anda
                  </label>
                  <input
                    id="sender-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => {
                      setSenderName(e.target.value);
                      if (formStatus !== 'idle') setFormStatus('idle');
                    }}
                    placeholder="Contoh: Nadia Putri"
                    className="mt-1.5 w-full rounded-xl border border-[#E3E6E1] bg-[#FAF9F7] px-4 py-3 text-sm text-[#1D2420] placeholder:text-[#8A968F] transition-colors focus:border-[#2D6A4F] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message-body"
                    className="block text-xs font-semibold text-[#1D2420]"
                  >
                    Pesan
                  </label>
                  <textarea
                    id="message-body"
                    rows={4}
                    value={messageBody}
                    onChange={(e) => {
                      setMessageBody(e.target.value);
                      if (formStatus !== 'idle') setFormStatus('idle');
                    }}
                    placeholder="Ceritakan keperluan kolaborasi, magang, atau proyek kreatif Anda..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-[#E3E6E1] bg-[#FAF9F7] px-4 py-3 text-sm text-[#1D2420] placeholder:text-[#8A968F] transition-colors focus:border-[#2D6A4F] focus:bg-white focus:outline-none"
                  />
                </div>

                {formStatus === 'error' && (
                  <p role="alert" className="text-xs font-medium text-[#BA4361]">
                    Mohon isi nama dan pesan Anda terlebih dahulu sebelum mengirim.
                  </p>
                )}

                {formStatus === 'ready' && (
                  <p role="status" className="text-xs font-medium text-[#2D6A4F]">
                    Membuka draf email menuju {PROFILE.email}...
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2D6A4F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#214D3B]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Buka di Aplikasi Email</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
