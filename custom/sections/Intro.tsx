import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Copy, Mail } from 'lucide-react';
import { Image, Link, Markdown, useLocale, type SectionProps } from '@/custom';
import { brandIcons } from '@/lib/brandIcons';

interface Contact {
  email: string;
  github: string;
  twitter?: string;
  linkedin?: string;
  xiaohongshu?: string;
  wechat: string;
  photo: string;
}

function WeChat({ id, zh }: { id: string; zh: boolean }) {
  const popup = useRef<HTMLDetailsElement>(null);
  const text = useRef<HTMLElement>(null);
  const [result, setResult] = useState<'ready' | 'copied' | 'selected'>('ready');
  const caption = zh ? '复制微信号' : 'Copy WeChat ID';
  const feedback = result === 'copied' ? (zh ? '已复制' : 'Copied')
    : result === 'selected' ? (zh ? '请手动复制' : 'Copy manually') : '';

  useEffect(() => {
    const outside = (event: Event) => {
      if (popup.current?.open && !popup.current.contains(event.target as Node)) popup.current.open = false;
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(id);
      setResult('copied');
    } catch {
      if (text.current) window.getSelection()?.selectAllChildren(text.current);
      setResult('selected');
    }
  };

  return (
    <details className="wechat" ref={popup} onToggle={() => setResult('ready')} onKeyDown={e => {
      if (e.key === 'Escape' && popup.current) {
        popup.current.open = false;
        popup.current.querySelector('summary')?.focus();
      }
    }}>
      <summary title={zh ? '微信' : 'WeChat'}>
        <svg viewBox="0 0 26 24" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M18.6 9C18 5 14.3 2 9.6 2 4.5 2 .5 5.5.5 9.9c0 2.4 1.2 4.6 3.5 6.2l-.8 2.8 3.2-1.6c1.2.4 2.3.5 3.3.5a7 7 0 0 1-.4-2.3c0-4 3.9-7.4 8.6-7.4l.7.1ZM7.6 7.5a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 1 1 2.4 0Zm6.4 0a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 1 1 2.4 0Z"/>
          <path fillRule="evenodd" d="M25.5 15.5c0 2.1-1.1 3.7-2.9 5l.7 2.4-2.7-1.3c-.9.2-1.7.3-2.7.3-4.1 0-7.5-2.9-7.5-6.4S13.8 9 17.9 9s7.6 2.9 7.6 6.5Zm-9.1-1.9a1 1 0 1 1-2 0 1 1 0 1 1 2 0Zm5.1 0a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z"/>
        </svg>
        <span>{zh ? '微信' : 'WeChat'}</span><ChevronDown className="chevron" />
      </summary>
      <div className="wechat-panel">
        <div role="status">{feedback || (zh ? '微信号' : 'WeChat ID')}</div>
        <strong ref={text}>{id}</strong>
        <button type="button" onClick={copy} aria-label={caption} title={caption}>
          {result === 'copied' ? <Check/> : <Copy/>}
        </button>
      </div>
    </details>
  );
}

export default function Intro({ props, content }: SectionProps<Contact>) {
  const zh = useLocale() === 'zh';
  const { email, github, twitter, linkedin, xiaohongshu, wechat, photo } = props;
  return (
    <div className="intro">
      <h1 className="name">
        {zh ? '赵江睿' : 'Jiangrui Zhao'}
        <span lang={zh ? 'en' : 'zh'}>{zh ? 'Jiangrui Zhao' : '赵江睿'}</span>
      </h1>
      <div className="seaside">
        <div className="photo-window">
          <Image priority src={photo} alt={zh ? '傍晚在海边的赵江睿' : 'Jiangrui Zhao by the sea at dusk'} width={1728} height={3072}/>
        </div>
        <svg className="gulls" aria-hidden="true" viewBox="0 0 92 65" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 44q11-6 23 3 1-11 16-17" strokeWidth="2.4"/>
          <path d="M40 12q8-3 15 3 3-7 13-10M62 37q6-5 13-1 1-6 9-10" strokeWidth="2"/>
        </svg>
        <svg className="waves" aria-hidden="true" viewBox="0 0 100 36" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="3">
          <path d="M3 10q8-8 16 0t16 0 16 0 16 0 16 0 14 1M13 23q8-8 16 0t16 0 16 0 16 0 13 0"/>
        </svg>
      </div>
      {content && <Markdown content={content} className="bio" />}
      <div className="contacts">
        <a href={'mailto:' + email} title={email}><Mail strokeWidth={1.8}/><span>{zh ? '邮箱' : 'Email'}</span></a>
        <Link href={github} title="GitHub">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 .7A11.5 11.5 0 0 0 8.36 23.1c.57.1.78-.25.78-.56v-2.12c-3.19.7-3.86-1.35-3.86-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.33.95.11-.74.41-1.24.73-1.53-2.55-.29-5.23-1.27-5.23-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.99 10.99 0 0 1 5.75 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.73.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.38-5.25 5.67.41.35.78 1.06.78 2.14v3.11c0 .31.21.67.79.56A11.5 11.5 0 0 0 12 .7Z"/>
          </svg><span>GitHub</span>
        </Link>
        {twitter && (
          <Link href={twitter} title="X (Twitter)">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
              <path fillRule="evenodd" d="M1.3 2h6.6l5.45 7.3L19.7 2h2.16l-7.5 8.62L23 22h-6.6l-5.82-7.76L3.82 22H1.66l7.92-9.08L1.3 2Zm3.3 1.6 12.6 16.8h2.5L7.1 3.6H4.6Z"/>
            </svg><span>Twitter</span>
          </Link>
        )}
        {linkedin && (
          <Link href={linkedin} title="LinkedIn">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
              <path fillRule="evenodd" d="M3 1.5h18A1.5 1.5 0 0 1 22.5 3v18a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 21V3A1.5 1.5 0 0 1 3 1.5ZM4.5 9.4v10h3.1v-10H4.5Zm1.55-5A1.8 1.8 0 1 0 6.05 8a1.8 1.8 0 1 0 0-3.6ZM9.6 9.4v10h3.1v-5c0-1.4.3-2.6 2-2.6s1.7 1.6 1.7 2.7v4.9h3.1v-5.5c0-2.7-.5-4.7-3.7-4.7-1.5 0-2.5.8-3 1.6V9.4H9.6Z"/>
            </svg><span>LinkedIn</span>
          </Link>
        )}
        {xiaohongshu && (
          <Link href={xiaohongshu} title={zh ? '小红书' : 'RedNote (Xiaohongshu)'}>
            <svg className="rednote" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
              <path d={brandIcons.xiaohongshu} />
            </svg><span>{zh ? '小红书' : 'RedNote'}</span>
          </Link>
        )}
        <WeChat id={wechat} zh={zh} />
      </div>
    </div>
  );
}
