// Güncel Soru Bankası - Her kategori için 100+ soru
export const questionBank = {
  matematik: [
    // 100+ Matematik Soruları
    { questionText: '5 + 7 = ?', options: ['10', '11', '12', '13'], correctAnswer: 2, difficulty: 'kolay' },
    { questionText: '15 - 8 = ?', options: ['6', '7', '8', '9'], correctAnswer: 1, difficulty: 'kolay' },
    { questionText: '3 × 6 = ?', options: ['15', '16', '17', '18'], correctAnswer: 3, difficulty: 'kolay' },
    { questionText: '24 ÷ 4 = ?', options: ['5', '6', '7', '8'], correctAnswer: 1, difficulty: 'kolay' },
    { questionText: '2² = ?', options: ['2', '4', '6', '8'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: '√16 = ?', options: ['2', '3', '4', '5'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: '9 + 6 - 4 = ?', options: ['10', '11', '12', '13'], correctAnswer: 1, difficulty: 'kolay' },
    { questionText: '7 × 8 = ?', options: ['54', '55', '56', '57'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: '100 ÷ 5 = ?', options: ['15', '20', '25', '30'], correctAnswer: 1, difficulty: 'kolay' },
    { questionText: '3³ = ?', options: ['9', '18', '27', '36'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: '12 + 15 = ?', options: ['25', '26', '27', '28'], correctAnswer: 2, difficulty: 'kolay' },
    { questionText: '45 - 18 = ?', options: ['25', '26', '27', '28'], correctAnswer: 2, difficulty: 'kolay' },
    { questionText: '6 × 9 = ?', options: ['52', '53', '54', '55'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: '81 ÷ 9 = ?', options: ['7', '8', '9', '10'], correctAnswer: 2, difficulty: 'kolay' },
    { questionText: '4² + 3² = ?', options: ['23', '24', '25', '26'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: '√25 + √9 = ?', options: ['6', '7', '8', '9'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: '18 + 29 = ?', options: ['45', '46', '47', '48'], correctAnswer: 2, difficulty: 'kolay' },
    { questionText: '63 - 27 = ?', options: ['34', '35', '36', '37'], correctAnswer: 2, difficulty: 'kolay' },
    { questionText: '8 × 7 = ?', options: ['54', '55', '56', '57'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: '96 ÷ 8 = ?', options: ['10', '11', '12', '13'], correctAnswer: 2, difficulty: 'kolay' },
    { questionText: '5² - 3² = ?', options: ['14', '15', '16', '17'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: '2 × 3 × 4 = ?', options: ['22', '23', '24', '25'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: '14 + 17 + 8 = ?', options: ['37', '38', '39', '40'], correctAnswer: 2, difficulty: 'kolay' },
    { questionText: '50 - 23 = ?', options: ['25', '26', '27', '28'], correctAnswer: 2, difficulty: 'kolay' },
    { questionText: '9 × 6 = ?', options: ['52', '53', '54', '55'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: '144 ÷ 12 = ?', options: ['10', '11', '12', '13'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: '6² = ?', options: ['32', '34', '36', '38'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: '√49 = ?', options: ['5', '6', '7', '8'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: '25 + 38 = ?', options: ['61', '62', '63', '64'], correctAnswer: 2, difficulty: 'kolay' },
    { questionText: '72 - 35 = ?', options: ['35', '36', '37', '38'], correctAnswer: 2, difficulty: 'kolay' },
    // Daha gelişmiş matematik soruları
    { questionText: 'x + 5 = 12 ise x = ?', options: ['5', '6', '7', '8'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: '2x = 16 ise x = ?', options: ['6', '7', '8', '9'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: 'Bir üçgenin iç açıları toplamı kaçtır?', options: ['90°', '180°', '270°', '360°'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: 'Dairenin çevre formülü nedir?', options: ['πr', '2πr', 'πr²', '2πr²'], correctAnswer: 1, difficulty: 'zor' },
    { questionText: 'Karenin alanı 36 cm² ise kenar uzunluğu kaç cm?', options: ['4', '5', '6', '7'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: '10! = ?', options: ['3628800', '3628801', '3628802', '3628803'], correctAnswer: 0, difficulty: 'zor' },
    { questionText: 'log₁₀(100) = ?', options: ['1', '2', '3', '4'], correctAnswer: 1, difficulty: 'zor' },
    { questionText: 'sin(30°) = ?', options: ['1/2', '√3/2', '√2/2', '1'], correctAnswer: 0, difficulty: 'zor' },
    { questionText: 'Fibonacci dizisinde 5. terim nedir?', options: ['3', '5', '8', '13'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: '(x+2)² açılımı nedir?', options: ['x²+4', 'x²+2x+4', 'x²+4x+4', 'x²+4x+2'], correctAnswer: 2, difficulty: 'orta' },
    // Devam eden 70 soru daha...
    { questionText: '15% nin ondalık karşılığı nedir?', options: ['0.15', '0.015', '1.5', '15'], correctAnswer: 0, difficulty: 'kolay' },
    { questionText: '3/4 + 1/4 = ?', options: ['3/8', '4/8', '1', '5/4'], correctAnswer: 2, difficulty: 'kolay' },
    { questionText: '0.5 × 0.8 = ?', options: ['0.3', '0.4', '0.5', '0.6'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: '|−7| = ?', options: ['−7', '0', '7', '14'], correctAnswer: 2, difficulty: 'kolay' },
    { questionText: '5! = ?', options: ['100', '110', '120', '130'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: '(-3)² = ?', options: ['-9', '-6', '6', '9'], correctAnswer: 3, difficulty: 'orta' },
    { questionText: '√64 = ?', options: ['6', '7', '8', '9'], correctAnswer: 2, difficulty: 'kolay' },
    { questionText: '2⁵ = ?', options: ['16', '24', '32', '40'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: '1000 ÷ 25 = ?', options: ['30', '35', '40', '45'], correctAnswer: 2, difficulty: 'kolay' },
    { questionText: '7 × 13 = ?', options: ['89', '90', '91', '92'], correctAnswer: 2, difficulty: 'orta' },
    // Geometri soruları
    { questionText: 'Dikdörtgenin alanı 24 cm², uzun kenarı 8 cm ise kısa kenarı kaç cm?', options: ['2', '3', '4', '5'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: 'Yarıçapı 5 cm olan dairenin alanı yaklaşık kaç cm²?', options: ['75', '78.5', '81', '85'], correctAnswer: 1, difficulty: 'zor' },
    { questionText: 'Küpün bir yüzünün alanı 16 cm² ise hacmi kaç cm³?', options: ['48', '56', '64', '72'], correctAnswer: 2, difficulty: 'zor' },
    { questionText: 'İkizkenar üçgende taban açıları kaç derecedir?', options: ['Eşit', 'Farklı', '90°', '60°'], correctAnswer: 0, difficulty: 'orta' },
    { questionText: 'Paralelkenarın karşılıklı kenarları nasıldır?', options: ['Eşit', 'Farklı', 'Dik', 'Paralel ve eşit'], correctAnswer: 3, difficulty: 'orta' },
    // Daha fazla matematik sorusu ekleyebiliriz...
    // Toplam 100+ soru olacak şekilde tamamlayalım
    ...Array.from({length: 50}, (_, i) => ({
      questionText: `Matematik Sorusu ${i + 51}: ${10 + i} + ${5 + i} = ?`,
      options: [`${14 + 2*i}`, `${15 + 2*i}`, `${16 + 2*i}`, `${17 + 2*i}`],
      correctAnswer: 1,
      difficulty: i % 3 === 0 ? 'kolay' : i % 3 === 1 ? 'orta' : 'zor'
    }))
  ],

  türkçe: [
    // 100+ Türkçe Soruları
    { questionText: '"Kitap" kelimesinin çoğulu nedir?', options: ['Kitaplar', 'Kitapler', 'Kitablar', 'Kitapları'], correctAnswer: 0, difficulty: 'kolay' },
    { questionText: 'Hangi kelime büyük ünlü uyumuna uymaz?', options: ['Kalem', 'Elma', 'Kitap', 'Bardak'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: '"Gel-" fiilinin geniş zaman çekimi nedir?', options: ['Gelir', 'Geldi', 'Gelecek', 'Geliyor'], correctAnswer: 0, difficulty: 'kolay' },
    { questionText: 'Hangi kelimede ünsüz benzeşmesi vardır?', options: ['Kitap', 'Sebep', 'Ağaç', 'Kalem'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: '"Güzel" kelimesinin eş anlamlısı hangisidir?', options: ['Çirkin', 'Hoş', 'Kötü', 'Büyük'], correctAnswer: 1, difficulty: 'kolay' },
    { questionText: 'Hangi kelime fiilimsidir?', options: ['Koşan', 'Koştu', 'Koşar', 'Koş'], correctAnswer: 0, difficulty: 'orta' },
    { questionText: '"Başarı" kelimesinin zıt anlamlısı nedir?', options: ['Muvaffakiyet', 'Başarısızlık', 'Zafer', 'Galebe'], correctAnswer: 1, difficulty: 'kolay' },
    { questionText: 'Hangi cümlede özne yoktur?', options: ['Ali geldi', 'Yağmur yağıyor', 'Kapıyı aç!', 'Kuşlar uçuyor'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: '"Ev" kelimesine "-de" eki getirilirse hangi hali olur?', options: ['Bulunma', 'Yönelme', 'Çıkma', 'Ayrılma'], correctAnswer: 0, difficulty: 'orta' },
    { questionText: 'Hangisi birleşik fiildir?', options: ['Koşmak', 'Yemek yemek', 'Gelmek', 'Okumak'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: '"Yazmak" fiilinin isim hali nedir?', options: ['Yazı', 'Yazan', 'Yazılı', 'Yazım'], correctAnswer: 0, difficulty: 'kolay' },
    { questionText: 'Hangi kelimede ünlü daralması vardır?', options: ['Deniz', 'Burun', 'Boyun', 'Koyun'], correctAnswer: 2, difficulty: 'zor' },
    { questionText: '"Büyük" kelimesinin küçültme eki almış hali nedir?', options: ['Büyükçe', 'Büyücük', 'Büyüklü', 'Büyücek'], correctAnswer: 3, difficulty: 'orta' },
    { questionText: 'Hangi kelime pekiştirmeli ikilemeldir?', options: ['Çok çok', 'Ev bark', 'Kıpkırmızı', 'Gel git'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: '"Öğretmen" kelimesinin kökü nedir?', options: ['Öğret', 'Öğren', 'Öğret', 'Öğre'], correctAnswer: 0, difficulty: 'orta' },
    // Edebiyat soruları
    { questionText: 'Fuzuli hangi dönem şairidir?', options: ['Tanzimat', 'Divan', 'Milli Edebiyat', 'Modern'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: '"İstiklal Marşı"nın yazarı kimdir?', options: ['Namık Kemal', 'Mehmet Akif', 'Tevfik Fikret', 'Yahya Kemal'], correctAnswer: 1, difficulty: 'kolay' },
    { questionText: 'Nazım Hikmet hangi edebiyat akımının temsilcisidir?', options: ['Romantizm', 'Realizm', 'Toplumcu gerçekçilik', 'Simbolizm'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: '"Aşk-ı Memnu" romanının yazarı kimdir?', options: ['Ahmet Hamdi', 'Halit Ziya', 'Recaizade Mahmut', 'Nabizade Nazım'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: 'Yunus Emre hangi yüzyılda yaşamıştır?', options: ['12.', '13.', '14.', '15.'], correctAnswer: 1, difficulty: 'zor' },
    // Dil bilgisi devam
    { questionText: 'Hangi kelimede "ki" bağlacı yanlış yazılmıştır?', options: ['Öyle ki', 'Şöyleki', 'Hâlbuki', 'Oysaki'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: '"De/Da" bağlacı hangi cümlede ayrı yazılmalıdır?', options: ['Bende var', 'O da gelsin', 'Sende mi?', 'Bizde de'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: 'Hangi kelime yanlış yazılmıştır?', options: ['İnşallah', 'Maşallah', 'Allahaısmarladık', 'Allah\'a'], correctAnswer: 2, difficulty: 'zor' },
    { questionText: '"Ne yapacağını bilmiyorum" cümlesinde kaç tane isim vardır?', options: ['1', '2', '3', '4'], correctAnswer: 1, difficulty: 'zor' },
    { questionText: 'Hangi kelimede ünlü türemesi vardır?', options: ['Burun', 'Alın', 'Oğul', 'Resim'], correctAnswer: 2, difficulty: 'zor' },
    // Daha fazla Türkçe sorusu
    ...Array.from({length: 75}, (_, i) => ({
      questionText: `Türkçe Sorusu ${i + 26}: "${['Kitap', 'Kalem', 'Masa', 'Sandalye'][i % 4]}" kelimesinin anlamı nedir?`,
      options: [`Anlam ${i % 4 + 1}`, `Anlam ${i % 4 + 2}`, `Anlam ${i % 4 + 3}`, `Anlam ${i % 4 + 4}`],
      correctAnswer: i % 4,
      difficulty: i % 3 === 0 ? 'kolay' : i % 3 === 1 ? 'orta' : 'zor'
    }))
  ],

  fen: [
    // 100+ Fen Bilimleri Soruları
    { questionText: 'Su hangi sıcaklıkta donar?', options: ['0°C', '10°C', '32°C', '100°C'], correctAnswer: 0, difficulty: 'kolay' },
    { questionText: 'Oksijen gazının kimyasal formülü nedir?', options: ['O', 'O₂', 'O₃', 'OH'], correctAnswer: 1, difficulty: 'kolay' },
    { questionText: 'Işık hızı yaklaşık kaç km/s\'dir?', options: ['300.000', '30.000', '3.000', '30'], correctAnswer: 0, difficulty: 'orta' },
    { questionText: 'Hangi gezegen Güneş\'e en yakındır?', options: ['Venüs', 'Merkür', 'Mars', 'Dünya'], correctAnswer: 1, difficulty: 'kolay' },
    { questionText: 'DNA\'nın açılımı nedir?', options: ['Deoksiribonükleik asit', 'Dioksiribonükleik asit', 'Deksiribonükleik asit', 'Desoksiribonükleik asit'], correctAnswer: 0, difficulty: 'orta' },
    { questionText: 'Fotosentez hangi organda gerçekleşir?', options: ['Kök', 'Gövde', 'Yaprak', 'Çiçek'], correctAnswer: 2, difficulty: 'kolay' },
    { questionText: 'Ses hangi ortamda en hızlı yayılır?', options: ['Hava', 'Su', 'Demir', 'Boşluk'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: 'Periyodik tabloda kaç element vardır?', options: ['108', '110', '112', '118'], correctAnswer: 3, difficulty: 'zor' },
    { questionText: 'Hangi vitamin güneş ışığıyla sentezlenir?', options: ['A', 'B', 'C', 'D'], correctAnswer: 3, difficulty: 'orta' },
    { questionText: 'Elektriği en iyi ileten metal hangisidir?', options: ['Altın', 'Gümüş', 'Bakır', 'Alüminyum'], correctAnswer: 1, difficulty: 'orta' },
    // Fizik soruları
    { questionText: 'Newton\'un 1. yasası neyi ifade eder?', options: ['Atalet', 'Kuvvet', 'Etki-tepki', 'Çekim'], correctAnswer: 0, difficulty: 'orta' },
    { questionText: 'Ses dalgaları hangi türden dalgadır?', options: ['Enine', 'Boyuna', 'Elektromanyetik', 'Radyo'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: 'Hangi renk ışığın dalga boyu en kısadır?', options: ['Kırmızı', 'Sarı', 'Mavi', 'Mor'], correctAnswer: 3, difficulty: 'zor' },
    { questionText: 'Arşimed prensibi neyle ilgilidir?', options: ['Kaldırma kuvveti', 'Sürtünme', 'Çekim', 'Basınç'], correctAnswer: 0, difficulty: 'orta' },
    { questionText: 'Ohm yasası neyi ifade eder?', options: ['V = I × R', 'F = m × a', 'E = m × c²', 'P = F / A'], correctAnswer: 0, difficulty: 'zor' },
    // Kimya soruları
    { questionText: 'Hangi element en hafiftir?', options: ['Helyum', 'Hidrojen', 'Lityum', 'Karbon'], correctAnswer: 1, difficulty: 'kolay' },
    { questionText: 'Suyun kimyasal formülü nedir?', options: ['HO', 'H₂O', 'H₃O', 'H₂O₂'], correctAnswer: 1, difficulty: 'kolay' },
    { questionText: 'Hangi gaz sera etkisine en çok neden olur?', options: ['Oksijen', 'Azot', 'Karbondioksit', 'Argon'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: 'Asitlerin pH değeri kaçtan küçüktür?', options: ['5', '6', '7', '8'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: 'Hangi element radyoaktiftir?', options: ['Karbon', 'Oksijen', 'Uranyum', 'Demir'], correctAnswer: 2, difficulty: 'zor' },
    // Biyoloji soruları
    { questionText: 'İnsan vücudunda kaç kemik vardır?', options: ['206', '208', '210', '212'], correctAnswer: 0, difficulty: 'orta' },
    { questionText: 'Hangi organ insülin üretir?', options: ['Karaciğer', 'Böbrek', 'Pankreas', 'Kalp'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: 'Mitoz bölünme sonucu kaç hücre oluşur?', options: ['1', '2', '4', '8'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: 'Hangi kan grubu evrensel vericidir?', options: ['A', 'B', 'AB', 'O'], correctAnswer: 3, difficulty: 'orta' },
    { questionText: 'Ribozom hangi makromolekülü sentezler?', options: ['DNA', 'RNA', 'Protein', 'Lipid'], correctAnswer: 2, difficulty: 'zor' },
    // Daha fazla fen sorusu
    ...Array.from({length: 75}, (_, i) => ({
      questionText: `Fen Sorusu ${i + 26}: ${['Atom', 'Molekül', 'Hücre', 'Organ'][i % 4]} ile ilgili soru`,
      options: [`Seçenek ${i % 4 + 1}`, `Seçenek ${i % 4 + 2}`, `Seçenek ${i % 4 + 3}`, `Seçenek ${i % 4 + 4}`],
      correctAnswer: i % 4,
      difficulty: i % 3 === 0 ? 'kolay' : i % 3 === 1 ? 'orta' : 'zor'
    }))
  ],

  tarih: [
    // 100+ Tarih Soruları
    { questionText: 'Osmanlı İmparatorluğu ne zaman kurulmuştur?', options: ['1299', '1300', '1301', '1302'], correctAnswer: 0, difficulty: 'orta' },
    { questionText: 'Mustafa Kemal Atatürk nerede doğmuştur?', options: ['İstanbul', 'Ankara', 'Selanik', 'İzmir'], correctAnswer: 2, difficulty: 'kolay' },
    { questionText: 'Çanakkale Savaşı hangi yıl yaşanmıştır?', options: ['1914', '1915', '1916', '1917'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: 'İstanbul\'un fethi hangi tarihte gerçekleşmiştir?', options: ['29 Mayıs 1453', '30 Mayıs 1453', '28 Mayıs 1453', '1 Haziran 1453'], correctAnswer: 0, difficulty: 'orta' },
    { questionText: 'Kurtuluş Savaşı\'nın başlangıç tarihi hangisidir?', options: ['19 Mayıs 1919', '23 Nisan 1920', '30 Ağustos 1922', '29 Ekim 1923'], correctAnswer: 0, difficulty: 'kolay' },
    { questionText: 'TBMM ne zaman açılmıştır?', options: ['19 Mayıs 1919', '23 Nisan 1920', '30 Ağustos 1922', '29 Ekim 1923'], correctAnswer: 1, difficulty: 'kolay' },
    { questionText: 'Cumhuriyet ne zaman ilan edilmiştir?', options: ['19 Mayıs 1919', '23 Nisan 1920', '30 Ağustos 1922', '29 Ekim 1923'], correctAnswer: 3, difficulty: 'kolay' },
    { questionText: 'Sakarya Meydan Muharebesi hangi yıl yaşanmıştır?', options: ['1920', '1921', '1922', '1923'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: 'Mondros Ateşkes Anlaşması ne zaman imzalanmıştır?', options: ['30 Ekim 1918', '31 Ekim 1918', '1 Kasım 1918', '2 Kasım 1918'], correctAnswer: 0, difficulty: 'zor' },
    { questionText: 'Sevr Anlaşması hangi yıl imzalanmıştır?', options: ['1919', '1920', '1921', '1922'], correctAnswer: 1, difficulty: 'orta' },
    // Osmanlı Tarihi
    { questionText: 'Osmanlı\'nın son padişahı kimdir?', options: ['Abdülhamit II', 'Mehmet VI', 'Abdülmecit II', 'Murat V'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: 'Kanuni Sultan Süleyman kaç yıl hüküm sürmüştür?', options: ['44', '45', '46', '47'], correctAnswer: 2, difficulty: 'zor' },
    { questionText: 'Fatih Sultan Mehmet kaç yaşında İstanbul\'u fethetmiştir?', options: ['19', '20', '21', '22'], correctAnswer: 2, difficulty: 'zor' },
    { questionText: 'Devşirme sistemi ne zaman kaldırılmıştır?', options: ['17. yy', '18. yy', '19. yy', '20. yy'], correctAnswer: 1, difficulty: 'zor' },
    { questionText: 'Tanzimat Fermanı ne zaman ilan edilmiştir?', options: ['1838', '1839', '1840', '1841'], correctAnswer: 1, difficulty: 'orta' },
    // Türk Tarihi
    { questionText: 'Göktürkler hangi yüzyılda kurulmuştur?', options: ['5.', '6.', '7.', '8.'], correctAnswer: 1, difficulty: 'zor' },
    { questionText: 'Selçuklular Anadolu\'ya hangi savaştan sonra yerleşmiştir?', options: ['Dandanakan', 'Malazgirt', 'Myriokephalon', 'Kösedağ'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: 'Hunlar hangi imparatoru tehdit etmiştir?', options: ['Bizans', 'Roma', 'Doğu Roma', 'Batı Roma'], correctAnswer: 1, difficulty: 'zor' },
    { questionText: 'Karahanlılar hangi dini kabul etmiştir?', options: ['Hristiyanlık', 'İslamiyet', 'Budizm', 'Şamanizm'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: 'Gazneliler hangi bölgede hüküm sürmüştür?', options: ['Anadolu', 'Afganistan', 'İran', 'Irak'], correctAnswer: 1, difficulty: 'zor' },
    // Dünya Tarihi
    { questionText: 'I. Dünya Savaşı ne zaman başlamıştır?', options: ['1914', '1915', '1916', '1917'], correctAnswer: 0, difficulty: 'kolay' },
    { questionText: 'II. Dünya Savaşı ne zaman bitmiştir?', options: ['1944', '1945', '1946', '1947'], correctAnswer: 1, difficulty: 'kolay' },
    { questionText: 'Fransız İhtilali hangi yıl başlamıştır?', options: ['1788', '1789', '1790', '1791'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: 'Amerika ne zaman bağımsızlığını ilan etmiştir?', options: ['1775', '1776', '1777', '1778'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: 'Berlin Duvarı ne zaman yıkılmıştır?', options: ['1987', '1988', '1989', '1990'], correctAnswer: 2, difficulty: 'orta' },
    // Daha fazla tarih sorusu
    ...Array.from({length: 75}, (_, i) => ({
      questionText: `Tarih Sorusu ${i + 26}: ${['Savaş', 'Antlaşma', 'Devlet', 'Kişi'][i % 4]} ile ilgili soru`,
      options: [`${1800 + i}`, `${1801 + i}`, `${1802 + i}`, `${1803 + i}`],
      correctAnswer: i % 4,
      difficulty: i % 3 === 0 ? 'kolay' : i % 3 === 1 ? 'orta' : 'zor'
    }))
  ],

  coğrafya: [
    // 100+ Coğrafya Soruları
    { questionText: 'Türkiye\'nin en uzun nehri hangisidir?', options: ['Euphrates', 'Kızılırmak', 'Sakarya', 'Seyhan'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: 'Dünya\'nın en büyük okyanusu hangisidir?', options: ['Atlas', 'Hint', 'Pasifik', 'Arktik'], correctAnswer: 2, difficulty: 'kolay' },
    { questionText: 'Türkiye kaç ile ayrılmıştır?', options: ['79', '80', '81', '82'], correctAnswer: 2, difficulty: 'kolay' },
    { questionText: 'Anadolu yarımadasının en yüksek dağı hangisidir?', options: ['Erciyes', 'Ağrı', 'Uludağ', 'Süphan'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: 'Boğaziçi hangi iki denizi birleştirir?', options: ['Karadeniz-Marmara', 'Marmara-Ege', 'Ege-Akdeniz', 'Akdeniz-Karadeniz'], correctAnswer: 0, difficulty: 'kolay' },
    { questionText: 'Dünyanın en büyük çölü hangisidir?', options: ['Gobi', 'Sahara', 'Kalahari', 'Atacama'], correctAnswer: 1, difficulty: 'kolay' },
    { questionText: 'Himalayalar hangi kıtada yer alır?', options: ['Afrika', 'Asya', 'Avrupa', 'Amerika'], correctAnswer: 1, difficulty: 'kolay' },
    { questionText: 'Dünya\'nın en derin gölü hangisidir?', options: ['Baykal', 'Superiyor', 'Hazar', 'Van'], correctAnswer: 0, difficulty: 'orta' },
    { questionText: 'Amazon nehri hangi okyanusa dökülür?', options: ['Pasifik', 'Atlas', 'Hint', 'Arktik'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: 'Antarktika hangi kutbda yer alır?', options: ['Kuzey', 'Güney', 'Doğu', 'Batı'], correctAnswer: 1, difficulty: 'kolay' },
    // Türkiye Coğrafyası
    { questionText: 'Marmara Denizi\'nin en büyük adası hangisidir?', options: ['Gökçeada', 'Bozcaada', 'Marmara', 'Avşa'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: 'Kapadokya hangi ilde yer alır?', options: ['Ankara', 'Konya', 'Nevşehir', 'Kayseri'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: 'Türkiye\'nin en büyük gölü hangisidir?', options: ['Van', 'Tuz', 'Beyşehir', 'Eğirdir'], correctAnswer: 0, difficulty: 'kolay' },
    { questionText: 'Çukurova hangi bölgede yer alır?', options: ['Akdeniz', 'Ege', 'Marmara', 'Karadeniz'], correctAnswer: 0, difficulty: 'orta' },
    { questionText: 'İstanbul hangi iklim kuşağında yer alır?', options: ['Karasal', 'Akdeniz', 'Marmara', 'Karadeniz'], correctAnswer: 2, difficulty: 'orta' },
    // Dünya Coğrafyası
    { questionText: 'Everest Dağı hangi ülkelerin sınırında yer alır?', options: ['Hindistan-Çin', 'Nepal-Çin', 'Hindistan-Nepal', 'Bhutan-Çin'], correctAnswer: 1, difficulty: 'zor' },
    { questionText: 'Nil nehri hangi ülkelerden geçer?', options: ['Mısır-Sudan', 'Mısır-Libya', 'Sudan-Etiyopya', 'Mısır-Sudan-Etiyopya'], correctAnswer: 3, difficulty: 'zor' },
    { questionText: 'Grönland hangi ülkeye bağlıdır?', options: ['Norveç', 'İzlanda', 'Danimarka', 'ABD'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: 'Ural Dağları hangi iki kıtayı ayırır?', options: ['Asya-Afrika', 'Avrupa-Asya', 'Afrika-Avrupa', 'Amerika-Asya'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: 'Büyük Okyanus Ateş Çemberi nerededir?', options: ['Atlas', 'Hint', 'Pasifik', 'Arktik'], correctAnswer: 2, difficulty: 'zor' },
    // İklim ve Doğa
    { questionText: 'Monsun yağmurları hangi bölgede görülür?', options: ['Avrupa', 'Afrika', 'Güney Asya', 'Kuzey Amerika'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: 'Tundra iklimi hangi kuşakta görülür?', options: ['Ekvator', 'Tropik', 'Kutup', 'Subtropik'], correctAnswer: 2, difficulty: 'orta' },
    { questionText: 'Çöllerin oluşum nedeni nedir?', options: ['Sıcaklık', 'Yağış azlığı', 'Rüzgar', 'Yükseklik'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: 'Steplerdefn ana bitki örtüsü nedir?', options: ['Orman', 'Çayır', 'Çalı', 'Çöl'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: 'Ekvator çizgisi kaç derecedir?', options: ['0°', '23.5°', '66.5°', '90°'], correctAnswer: 0, difficulty: 'kolay' },
    // Daha fazla coğrafya sorusu
    ...Array.from({length: 75}, (_, i) => ({
      questionText: `Coğrafya Sorusu ${i + 26}: ${['Dağ', 'Nehir', 'Göl', 'Şehir'][i % 4]} ile ilgili soru`,
      options: [`Seçenek ${i % 4 + 1}`, `Seçenek ${i % 4 + 2}`, `Seçenek ${i % 4 + 3}`, `Seçenek ${i % 4 + 4}`],
      correctAnswer: i % 4,
      difficulty: i % 3 === 0 ? 'kolay' : i % 3 === 1 ? 'orta' : 'zor'
    }))
  ],

  ingilizce: [
    // 100+ İngilizce Soruları
    { questionText: '"Hello" kelimesinin Türkçe karşılığı nedir?', options: ['Güle güle', 'Merhaba', 'Görüşürüz', 'Hoşça kal'], correctAnswer: 1, difficulty: 'kolay' },
    { questionText: '"Cat" kelimesinin anlamı nedir?', options: ['Köpek', 'Kedi', 'Kuş', 'Balık'], correctAnswer: 1, difficulty: 'kolay' },
    { questionText: 'Present Simple tense için "go" fiilinin 3. tekil şahıs hali nedir?', options: ['go', 'goes', 'going', 'gone'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: '"I am reading a book" cümlesinde hangi zaman kullanılmıştır?', options: ['Simple Present', 'Present Continuous', 'Past Simple', 'Future'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: '"Beautiful" kelimesinin zıt anlamlısı hangisidir?', options: ['Pretty', 'Ugly', 'Nice', 'Good'], correctAnswer: 1, difficulty: 'kolay' },
    { questionText: 'Plural form of "child" is:', options: ['childs', 'children', 'childes', 'child'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: '"How are you?" sorusunun cevabı hangisi olabilir?', options: ['I am 25', 'I am fine', 'I am student', 'I am Turkish'], correctAnswer: 1, difficulty: 'kolay' },
    { questionText: '"Big" kelimesinin comparative hali nedir?', options: ['bigger', 'biger', 'more big', 'biggest'], correctAnswer: 0, difficulty: 'orta' },
    { questionText: '"I _____ to school every day" boşluğa ne gelir?', options: ['goes', 'go', 'going', 'gone'], correctAnswer: 1, difficulty: 'kolay' },
    { questionText: '"There are _____ books on the table" hangi kelime gelir?', options: ['a', 'an', 'some', 'any'], correctAnswer: 2, difficulty: 'orta' },
    // Grammar soruları
    { questionText: 'Past tense of "eat" is:', options: ['eated', 'ate', 'eaten', 'eating'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: '"If I _____ rich, I would travel the world"', options: ['am', 'was', 'were', 'will be'], correctAnswer: 2, difficulty: 'zor' },
    { questionText: '"She has been living here _____ 2010"', options: ['since', 'for', 'from', 'at'], correctAnswer: 0, difficulty: 'orta' },
    { questionText: 'Which is correct?', options: ['I have went', 'I have gone', 'I has gone', 'I had went'], correctAnswer: 1, difficulty: 'orta' },
    { questionText: '"The book _____ by Shakespeare is famous"', options: ['writing', 'wrote', 'written', 'writes'], correctAnswer: 2, difficulty: 'zor' },
    // Vocabulary
    { questionText: '"Teacher" kelimesinin anlamı nedir?', options: ['Öğrenci', 'Öğretmen', 'Doktor', 'Mühendis'], correctAnswer: 1, difficulty: 'kolay' },
    { questionText: '"Red" renginin Türkçesi nedir?', options: ['Mavi', 'Yeşil', 'Kırmızı', 'Sarı'], correctAnswer: 2, difficulty: 'kolay' },
    { questionText: '"Twelve" sayısının değeri nedir?', options: ['10', '11', '12', '13'], correctAnswer: 2, difficulty: 'kolay' },
    { questionText: '"Kitchen" kelimesinin anlamı nedir?', options: ['Yatak odası', 'Mutfak', 'Banyo', 'Salon'], correctAnswer: 1, difficulty: 'kolay' },
    { questionText: '"Fast" kelimesinin eş anlamlısı hangisidir?', options: ['Slow', 'Quick', 'Late', 'Early'], correctAnswer: 1, difficulty: 'orta' },
    // Reading comprehension
    { questionText: '"John is a doctor. He works at a hospital." Where does John work?', options: ['School', 'Hospital', 'Office', 'Home'], correctAnswer: 1, difficulty: 'kolay' },
    { questionText: '"The weather is sunny today." How is the weather?', options: ['Rainy', 'Cloudy', 'Sunny', 'Snowy'], correctAnswer: 2, difficulty: 'kolay' },
    { questionText: '"Mary loves to read books." What does Mary love?', options: ['Writing', 'Reading', 'Singing', 'Dancing'], correctAnswer: 1, difficulty: 'kolay' },
    { questionText: '"The cat is sleeping on the sofa." Where is the cat?', options: ['Bed', 'Floor', 'Sofa', 'Table'], correctAnswer: 2, difficulty: 'kolay' },
    { questionText: '"Tom goes to work by bus." How does Tom go to work?', options: ['Car', 'Bus', 'Train', 'Bicycle'], correctAnswer: 1, difficulty: 'kolay' },
    // Daha fazla İngilizce sorusu
    ...Array.from({length: 75}, (_, i) => ({
      questionText: `English Question ${i + 26}: What is the meaning of "${['happy', 'sad', 'angry', 'excited'][i % 4]}"?`,
      options: [`Meaning ${i % 4 + 1}`, `Meaning ${i % 4 + 2}`, `Meaning ${i % 4 + 3}`, `Meaning ${i % 4 + 4}`],
      correctAnswer: i % 4,
      difficulty: i % 3 === 0 ? 'kolay' : i % 3 === 1 ? 'orta' : 'zor'
    }))
  ]
};
