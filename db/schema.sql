CREATE TABLE staff (
  id          INTEGER PRIMARY KEY,
  nickname    TEXT NOT NULL,
  grade       TEXT NOT NULL DEFAULT 'guest',
  created_on  DATE NOT NULL
);

CREATE TABLE rooms (
  id          INTEGER PRIMARY KEY,
  label       TEXT NOT NULL,
  capacity    INTEGER NOT NULL CHECK (capacity > 0)
);

CREATE TABLE notes (
  id          INTEGER PRIMARY KEY,
  room_id     INTEGER NOT NULL REFERENCES rooms (id),
  writer_id   INTEGER NOT NULL REFERENCES staff (id),
  body        TEXT NOT NULL,
  created_on  DATE NOT NULL
);
