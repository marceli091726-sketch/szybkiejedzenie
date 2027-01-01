# Co dziś na obiad?

Uruchom lokalnie poleceniem `python3 -m http.server 3000 --directory public`. Netlify odczyta katalog public z netlify.toml. Przy ręcznej publikacji prześlij tylko katalog public.

## Przed sprzedażą

1. Utwórz produkt cyfrowy w Naffy. Pełny PDF wgraj wyłącznie do panelu produktu i włącz wydanie po opłaceniu.
2. W public/oferta.js wklej adres HTTPS koszyka w pole koszyk, wpisz cenę brutto jako liczbę w cenaPLN (kropka dziesiętna) i uzupełnij dostawa zgodnie z ustawieniami platformy. Zmiana ceny na stronie wymaga osobnej aktualizacji w Naffy. Nie wpisuj kluczy API ani adresu pliku.
3. Uzupełnij dane sprzedawcy, kontakt oraz trzy adresy HTTPS dokumentów prawnych. Sprawdź zgodność warunków i ceny z koszykiem.
4. Przetestuj zakup i dostawę na platformie przed rozpoczęciem sprzedaży. Po zmianach opublikuj ponownie katalog public.
