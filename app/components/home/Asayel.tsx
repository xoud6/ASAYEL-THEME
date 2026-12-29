import { Image, Link } from '@salla.sa/twilight-theme-engine/common';
import { useTwilight } from '@salla.sa/twilight-theme-engine/providers';
import { LatestProducts } from './LatestProducts';

type Data = { text?: string; button?: string; whatsapp?: string; title?: string; categories?: { url?: string; image?: string; name?: string }[] };

export function AlHero({ data }: { data: Data }) {
  const { store } = useTwilight();
  const phone = String(data.whatsapp || '').replace(/\D/g, '');
  return (
    <section className="al-hero">
      <Image src={store?.logo} alt={store?.name || ''} />
      <h1>{data.text || 'عبايات تجمع بين الأصالة والأناقة'}</h1>
      <a className="al-btn" href="#al-new">{data.button || 'تسوقي الآن'}</a>
      {phone && <a className="al-wa" href={`https://wa.me/${phone}`} aria-label="واتساب"><i className="sicon-whatsapp" /></a>}
    </section>
  );
}

export function AlCategories({ data }: { data: Data }) {
  return (
    <section className="container al-cats">
      {data.title && <p className="al-ribbon">{data.title}</p>}
      <div>
        {(data.categories || []).map((c, i) => (
          <Link key={c.url || i} to={c.url || '/'}>
            <Image src={c.image} alt={c.name || ''} />
            <span>{c.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function AlNew({ data }: { data: Data }) {
  return (
    <div id="al-new" className="container al-new">
      <LatestProducts data={{ title: data.title || 'التشكيلة الجديدة' }} />
    </div>
  );
}
