'use client';
import { useState } from 'react';
import TextType from './reactbits/TextType';

// Percakapan kecil di samping maskot: orang mengetik, jendela izin muncul, tombol Allow tertekan.
export default function HeroTalk({ asks, title, allow, done }: { asks: string[][]; title: string; allow: string; done: string }) {
  const texts = asks.map(([a]) => a);
  const [i, setI] = useState(0);
  return (
    <div className="talkover" aria-hidden="true">
      <div className="ask"><TextType text={texts} typingSpeed={42} pauseDuration={4300} deletingSpeed={14} cursorStyle="bar" cursorColor="#F6CF6B" onSentenceComplete={(_, n) => setI((n + 1) % asks.length)} /></div>
      <div className="mini" key={i}>
        <b>{title}</b>
        <p>{asks[i][1]}</p>
        <span className="press">{allow}</span>
        <span className="done">{done}</span>
      </div>
    </div>
  );
}
