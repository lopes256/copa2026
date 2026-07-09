CREATE TABLE IF NOT EXISTS teams (
  id VARCHAR(10) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  flag VARCHAR(10) NOT NULL,
  "group" CHAR(1) NOT NULL
);

CREATE TABLE IF NOT EXISTS group_matches (
  id VARCHAR(10) PRIMARY KEY,
  home_team VARCHAR(10) NOT NULL REFERENCES teams(id),
  away_team VARCHAR(10) NOT NULL REFERENCES teams(id),
  home_score INT,
  away_score INT,
  "group" CHAR(1) NOT NULL,
  date VARCHAR(10) NOT NULL,
  stadium VARCHAR(100) NOT NULL,
  played BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS knockout_matches (
  id VARCHAR(10) PRIMARY KEY,
  stage VARCHAR(20) NOT NULL,
  home_team VARCHAR(10) REFERENCES teams(id),
  away_team VARCHAR(10) REFERENCES teams(id),
  home_score INT,
  away_score INT,
  winner VARCHAR(10) REFERENCES teams(id),
  date VARCHAR(10) NOT NULL,
  stadium VARCHAR(100) NOT NULL,
  played BOOLEAN NOT NULL DEFAULT FALSE,
  round VARCHAR(10),
  bracket VARCHAR(10) NOT NULL DEFAULT 'upper',
  position INT NOT NULL DEFAULT 0
);
