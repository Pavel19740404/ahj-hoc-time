import React from 'react';
import withDateTimePretty from './withDateTimePretty';
import DateTime from './DateTime';

const DateTimePretty = withDateTimePretty(DateTime);

function VideoItem({ url, date }) {
  return (
    <div className="video-card">
      <iframe
        className="video-frame"
        src={url}
        title="video"
        allowFullScreen
      />
      <DateTimePretty date={date} />
    </div>
  );
}

export default VideoItem;
