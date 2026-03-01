-- Tüm boþ kategori alanlarýný 'Modern' olarak doldurur
UPDATE dbo.Posts 
SET Category = 'Modern' 
WHERE Category IS NULL OR Category = '';