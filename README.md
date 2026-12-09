# Studio Management UI

İzmir Tınaztepe Üniversitesi BPR215 dersinde kullanılan React + Vite stüdyo yönetim paneli. Genel Bakış, Ders Programı, Üyeler ve üye işlemleri, Salonlar, Eğitmenler ve Ders Türleri ekranlarını içerir.

## Yerelde çalıştırma

1. [Studio Management API](https://github.com/goncakoprulu/studio-management-api) projesini başlatın. Windows’ta Visual Studio’da `http` profilini seçin; terminalde proje klasöründen `dotnet run --launch-profile http` kullanabilirsiniz.
2. [Swagger’ı açın](http://localhost:5050/swagger/index.html). `GET /api/dashboard/summary` isteğinin JSON döndürdüğünü kontrol edin.
3. Node.js 22.12 veya üzeriyle bu deponun kökünde `npm ci`, ardından `npm run dev` çalıştırın. Paneli [localhost:5173](http://localhost:5173) adresinde açın.
4. API başka adreste çalışıyorsa `.env.example` dosyasını örnek alıp `.env.local` dosyasında `VITE_API_URL` değerini değiştirin ve Vite’ı yeniden başlatın. Bu adrese `/api` veya `/swagger` eklemeyin. Frontend adresi değişirse API’nin izinli CORS adreslerini de kontrol edin.

Üretim derlemesini kontrol etmek için: `npm run build`.

## Dosya düzeni

- `src/pages/`: Sayfaların içerikleri ve ekran akışları.
- `src/layouts/DashboardLayout.jsx`: Menü, üst bar, sayfa içeriği ve footer için ortak yerleşim.
- `src/components/`: Sidebar, StatCard ve ScheduleTable gibi tekrar kullanılan parçalar.
- `src/api.js`: Ortak API adresi ve HTTP çağrısı. `src/hooks/useResource.js`: Bir kaynağı yükleme, hata ve yenileme durumları.

## Genel Bakış’ta hızlı işlemler

- **Yeni oturum** ve **Yeni üye** bağlantıları ilgili formu açar.
- **Bugünkü oturumlar** bölümünde salon seçimi, yüklenen listeyi ek bir API isteği olmadan filtreler.
- Üye listesindeki arama, ad veya tam üye numarasıyla çalışır.
- `src/studio-theme.css`: Renk, tipografi ve ortak görsel kimlik.
