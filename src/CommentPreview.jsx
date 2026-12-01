import { useState } from 'react';

export default function CommentPreview() {
  const [text, setText] = useState('Hello team! **Check this note**');

  return (
    <div style={{ padding: '12px', border: '1px solid #ddd', marginTop: '12px' }}>
      <h3>Live Note Preview</h3>
      <textarea
        rows={3}
        style={{ width: '100%', marginBottom: '8px' }}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div
        style={{ padding: '8px', background: '#f9f9f9' }}
        dangerouslySetInnerHTML={{ __html: text }}
      />
    </div>
  );
}