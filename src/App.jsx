import { useState } from 'react'
import './App.css'

function App() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  // 20 fotos
  const photos = [
    'https://res.cloudinary.com/duhzpeits/image/upload/v1771041183/79d1f94e-9a32-43e1-a94a-64f98e13686f.png',
    'https://res.cloudinary.com/duhzpeits/image/upload/v1771041255/c6ce9e3b-9c21-4437-974e-760389490080.png',
    'https://res.cloudinary.com/duhzpeits/image/upload/v1771041327/2b9734fd-e719-490a-9ce0-dcbcae943be4.png',
    'https://res.cloudinary.com/duhzpeits/image/upload/v1771041387/ebbc9874-dfa0-4fc9-bfb1-32c59d4d17d3.png',
    'https://res.cloudinary.com/duhzpeits/image/upload/v1771041480/6df0f042-2588-43a5-ac15-436841403770.png',
    'https://res.cloudinary.com/duhzpeits/image/upload/v1771041601/589c9cb2-9dfb-410e-b5c8-ec8c348ad279.png',
    'https://res.cloudinary.com/duhzpeits/image/upload/v1771041672/5a12d1f4-2fd3-4c13-ab62-970e04812dcb.png',
    'https://res.cloudinary.com/duhzpeits/image/upload/v1771041736/eca6aa44-f9a6-4c14-b0d3-a65e87dbd0f0.png',
    'https://res.cloudinary.com/duhzpeits/image/upload/v1771041802/1d2134c1-d7eb-4055-9fbc-36c68a9da92c.png',
    'https://res.cloudinary.com/duhzpeits/image/upload/v1771041867/578b15c2-e3b6-4072-a982-0e310826a639.png',
    'https://res.cloudinary.com/duhzpeits/image/upload/v1771041954/c8e407fc-c870-4035-99e5-9f27f86c663c.png',
    'https://res.cloudinary.com/duhzpeits/image/upload/v1771042554/9a433514-0684-4561-881e-06302faf2f27.png',
    'https://res.cloudinary.com/duhzpeits/image/upload/v1771042865/ea1496ee-b530-42c7-9c2b-c01ae2fb4d2e.png',
    'https://res.cloudinary.com/duhzpeits/image/upload/v1771042941/490e2246-9d13-421d-97d3-03fe8bcb2e8a.png',
    'https://res.cloudinary.com/duhzpeits/image/upload/v1771043054/b3d52519-400c-4f13-b649-32cc2b06d251.png',
    'https://res.cloudinary.com/duhzpeits/image/upload/v1771043594/74c9b861-3662-4e25-bc72-c40b5f51a97f.png',
    'https://res.cloudinary.com/duhzpeits/image/upload/v1771043680/c619b905-b5b0-4222-9ae2-e5179ecef367.png',
    'https://res.cloudinary.com/duhzpeits/image/upload/v1771043735/6f22092c-0aad-4752-9814-c9e2e8363993.png',
    'https://res.cloudinary.com/duhzpeits/image/upload/v1771043798/fb15a87f-682f-444d-a5e7-d75d8a148b73.png',
    'https://res.cloudinary.com/duhzpeits/image/upload/v1771043874/785efc73-dbc8-4a40-b361-c04cfe0deef6.png'
  ];

  return (
    <div className="container">
      <h1 className="title">¡Feliz San Valentín! ❤️</h1>
      
      <div className="table-wrapper">
        <div className="table">
          {/* Flores abajo a la izquierda */}
          <div className="flowers-group">
            {[1, 2, 3, 4, 5].map((n) => (
              <div key={n} className={`flower f${n}`}>
                <div className="stem"></div>
                <div className="leaf left"></div>
                <div className="leaf right"></div>
                <div className="tulip">
                  <div className="petal back"></div>
                  <div className="petal left"></div>
                  <div className="petal center"></div>
                  <div className="petal right"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Fotos */}
          {photos.map((photo, i) => {
            const positions = [
              { top: '12%', left: '12%', rotate: -8 },
              { top: '8%', left: '28%', rotate: 5 },
              { top: '15%', left: '44%', rotate: -3 },
              { top: '10%', left: '62%', rotate: 7 },
              { top: '18%', left: '76%', rotate: -5 },
              { top: '32%', left: '10%', rotate: 4 },
              { top: '28%', left: '26%', rotate: -6 },
              { top: '35%', left: '42%', rotate: 8 },
              { top: '30%', left: '60%', rotate: -4 },
              { top: '38%', left: '78%', rotate: 6 },
              { top: '52%', left: '15%', rotate: -7 },
              { top: '48%', left: '32%', rotate: 3 },
              { top: '55%', left: '48%', rotate: -5 },
              { top: '50%', left: '66%', rotate: 9 },
              { top: '58%', left: '80%', rotate: -3 },
              { top: '68%', left: '12%', rotate: -4 },
              { top: '65%', left: '30%', rotate: 6 },
              { top: '70%', left: '46%', rotate: -8 },
              { top: '66%', left: '64%', rotate: 4 },
              { top: '72%', left: '78%', rotate: 7 }
            ];
            
            const pos = positions[i];
            return (
              <div
                key={i}
                className="photo"
                style={{
                  top: pos.top,
                  left: pos.left,
                  transform: `rotate(${pos.rotate}deg)`,
                  zIndex: i
                }}
              >
                <img src={photo} alt={`Recuerdo ${i + 1}`} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default App
