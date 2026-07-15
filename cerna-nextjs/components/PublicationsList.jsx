'use client';

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

export default function PublicationsList() {
  const { t } = useLanguage();
  const p = t.publications;
  const [activeKey, setActiveKey] = useState('all');

  const filtered =
    activeKey === 'all'
      ? p.items
      : p.items.filter((item) => item.topicKey === activeKey);

  return (
    <>
      <div className="pub-filter">
        {p.topics.map((topic) => (
          <span
            key={topic.key}
            className={activeKey === topic.key ? 'on' : ''}
            onClick={() => setActiveKey(topic.key)}
          >
            {topic.label}
          </span>
        ))}
      </div>

      <div className="pub-list">
        {filtered.map((item) => (
          <a href="#" className="pub-row" key={item.title}>
            <span className="yr">{item.year}</span>
            <div>
              <h4>{item.title}</h4>
              <div className="meta">{item.meta}</div>
            </div>
            <span className="arrow">→</span>
          </a>
        ))}
        {filtered.length === 0 && (
          <p style={{ color: 'rgba(255,255,255,0.6)', padding: '26px 0' }}>
            {p.empty}
          </p>
        )}
      </div>
    </>
  );
}
