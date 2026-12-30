'use client';
import TextType from './reactbits/TextType';

// Gelembung di samping maskot: contoh permintaan yang diketik bergantian.
export default function HeroTalk({ asks }: { asks: string[] }) {
  return (
    <div className="talkover" aria-hidden="true">
      <div className="ask"><TextType text={asks} typingSpeed={42} pauseDuration={2600} deletingSpeed={14} cursorStyle="bar" cursorColor="#F6CF6B" /></div>
    </div>
  );
}
