import React from 'react';
import VideoItem from './VideoItem';
import './App.css';

const videos = [
  {
    id: 1,
    url: 'https://www.youtube.com/embed/UHSLHsBmCvs',
    date: '2017-07-31 13:24:00',
  },
  {
    id: 2,
    url: 'https://www.youtube.com/embed/7uG8fMBr5sQ',
    date: '2018-03-03 12:10:00',
  },
  {
    id: 3,
    url: 'https://www.youtube.com/embed/Vn4a5IAtpBk',
    date: '2018-02-03 29:16:00',
  },
  {
    id: 4,
    url: 'https://www.youtube.com/embed/UHSLHsBmCvs',
    date: '2018-01-03 12:10:00',
  },
  {
    id: 5,
    url: 'https://www.youtube.com/embed/GVSXmmTfXYs',
    date: '2018-01-01 16:17:00',
  },
  {
    id: 6,
    url: 'https://www.youtube.com/embed/Hw7muCBfOms',
    date: '2017-12-02 05:24:00',
  },
];

function App() {
  return (
    <div className="app">
      <h1>Форматирование даты публикации</h1>
      <div className="video-grid">
        {videos.map((v) => (
          <VideoItem key={v.id} url={v.url} date={v.date} />
        ))}
      </div>
    </div>
  );
}

export default App;
