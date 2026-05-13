import React from 'react';

function formatDate(dateStr) {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now - date;
  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMinutes < 60) {
    return `${diffMinutes} минут назад`;
  }
  if (diffHours < 24) {
    return `${diffHours} часов назад`;
  }
  return `${diffDays} дней назад`;
}

function withDateTimePretty(Component) {
  return function DateTimePretty({ date, ...rest }) {
    return <Component date={formatDate(date)} {...rest} />;
  };
}

export default withDateTimePretty;
