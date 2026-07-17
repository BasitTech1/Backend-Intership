INSERT INTO tasks (title, done)
SELECT
    'seed task ' || g,
    (g % 97 = 0)
FROM generate_series(1, 200000) AS g;