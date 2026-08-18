import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Send, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { fetchWishes, postWish } from '../lib/api';
import type { Wish } from '../lib/types';

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return '刚刚';
  if (m < 60) return `${m} 分钟前`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} 小时前`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${d} 天前`;
  return new Date(iso).toLocaleDateString('zh-CN');
}

export default function WishWall() {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [loading, setLoading] = useState(true);
  const [author, setAuthor] = useState('');
  const [message, setMessage] = useState('');
  const [err, setErr] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    fetchWishes()
      .then(setWishes)
      .catch(() => setErr('祝福加载失败，请稍后刷新重试'))
      .finally(() => setLoading(false));
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const msg = message.trim();
    if (!msg) {
      setErr('请写下你的祝福～');
      return;
    }
    if (msg.length > 200) {
      setErr('祝福太长了（最多 200 字）');
      return;
    }
    setErr('');
    setSending(true);
    try {
      const w = await postWish(author.trim(), msg);
      setWishes((prev) => [w, ...prev]);
      setMessage('');
      setSent(true);
      setTimeout(() => setSent(false), 3000);
    } catch {
      setErr('提交失败，请稍后再试');
    }
    setSending(false);
  };

  return (
    <section className="relative z-10 px-6 py-24 md:py-32">
      <SectionHeading
        eyebrow="BLESSINGS"
        title="星河祝福墙"
        description="来自亲友与陌生人的温柔，都值得被收藏。"
      />

      <div className="mx-auto mt-14 max-w-5xl">
        <motion.form
          onSubmit={(e) => void submit(e)}
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="glass mx-auto max-w-2xl rounded-3xl p-6 md:p-8"
        >
          <div className="flex flex-col gap-4 md:flex-row">
            <input
              value={author}
              onChange={(e) => setAuthor(e.target.value.slice(0, 20))}
              placeholder="你的昵称（选填）"
              className="w-full rounded-xl border border-gold-300/20 bg-white/5 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition-colors focus:border-gold-300/60 md:w-48"
            />
            <div className="relative flex-1">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value.slice(0, 200))}
                placeholder="写下你想对他们说的祝福…"
                rows={2}
                className="w-full resize-none rounded-xl border border-gold-300/20 bg-white/5 px-4 py-3 text-sm leading-6 text-slate-100 placeholder:text-slate-500 outline-none transition-colors focus:border-gold-300/60"
              />
              <span className="pointer-events-none absolute bottom-2 right-3 text-[10px] tabular-nums text-slate-500">
                {message.length}/200
              </span>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="min-h-4 text-xs" role="status">
              {err ? (
                <span className="text-blush-300">{err}</span>
              ) : sent ? (
                <span className="text-gold-300">已写下祝福 ✦ 谢谢你</span>
              ) : (
                <span className="text-slate-500">让善意在星河里传递</span>
              )}
            </p>
            <button type="submit" disabled={sending} className="btn-gold text-xs">
              <Send size={13} />
              {sending ? '提交中…' : '写下祝福'}
            </button>
          </div>
        </motion.form>

        <div className="mt-10">
          {loading ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="glass h-28 animate-pulse rounded-2xl" />
              ))}
            </div>
          ) : wishes.length === 0 ? (
            <p className="text-center text-sm text-slate-400">还没有祝福，来做第一个吧～</p>
          ) : (
            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
              {wishes.map((w, i) => (
                <motion.article
                  key={w.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
                  className="glass mb-4 break-inside-avoid rounded-2xl p-5"
                >
                  <Sparkles className="text-gold-300/70" size={14} aria-hidden="true" />
                  <p className="mt-3 text-sm leading-7 text-slate-200/90">{w.message}</p>
                  <footer className="mt-4 flex items-center justify-between text-[11px] text-slate-400">
                    <span className="text-gold-300/85">{w.author}</span>
                    <span>{timeAgo(w.created_at)}</span>
                  </footer>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
