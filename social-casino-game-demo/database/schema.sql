-- Social Casino Game Demo - dummy data only
-- DEMO ONLY: dummy coins, no real money, no prizes, no cash value.
CREATE TABLE IF NOT EXISTS demo_players (
  id INT AUTO_INCREMENT PRIMARY KEY,
  display_name VARCHAR(80) NOT NULL,
  dummy_coins INT NOT NULL DEFAULT 10000,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS demo_game_rounds (
  id INT AUTO_INCREMENT PRIMARY KEY,
  player_id INT NOT NULL,
  game VARCHAR(40) NOT NULL,
  dummy_bet INT NOT NULL,
  dummy_win INT NOT NULL DEFAULT 0,
  result VARCHAR(120),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (player_id) REFERENCES demo_players(id)
);
INSERT INTO demo_players (display_name, dummy_coins) VALUES
('Sara K.',98400),('Ali R.',87250),('John M.',76100),('Fatima S.',69800),('You (Demo)',10000);
