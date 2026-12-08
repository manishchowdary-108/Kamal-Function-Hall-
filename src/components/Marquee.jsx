import { marqueeWords } from '../data/site.js';
import Lotus from './Lotus.jsx';

const loop = [...marqueeWords, ...marqueeWords, ...marqueeWords];

export default function Marquee() {
  return (
    <div className="marquee">
      <p className="sr-only">
        Celebrations at Kamal Function Hall: {marqueeWords.join(', ')}.
      </p>
      <div className="marquee-track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div className="marquee-group" key={copy}>
            {loop.map((word, index) => (
              <span className="marquee-item" key={`${copy}-${index}`}>
                {word}
                <Lotus className="marquee-lotus" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
