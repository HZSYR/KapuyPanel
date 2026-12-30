'use client';
import { useState } from 'react';
import TextType from './reactbits/TextType';

// Percakapan kecil di samping maskot: orang mengetik, jendela izin muncul, tombol Allow tertekan.
const asks = [
  ['Upload this project to my shop', 'Upload 4 files'],
  ['Add a cron job for 2 a.m.', 'Add a cron job'],
  ['Make an email for support', 'Create support@example.com'],
];
const texts = asks.map(([a]) => a);

export default function HeroTalk() {
  const [i, setI] = useState(0);
  return (
    <div className="talkover" aria-hidden="true">
      <div className="ask"><TextType text={texts} typingSpeed={42} pauseDuration={4300} deletingSpeed={14} cursorStyle="bar" cursorColor="#F6CF6B" onSentenceComplete={(_, n) => setI((n + 1) % asks.length)} /></div>
      <div className="mini" key={i}>
        <b>Allow Claude?</b>
        <p>{asks[i][1]}</p>
        <span className="press">Allow</span>
        <span className="done">Done</span>
      </div>
    </div>
  );
}
