const items = ["मजूर नेमा", "Farm Doctors", "ट्रॅक्टर भाडे", "Nursery Plants", "पशुवैद्य", "Rotavator", "रोपवाटिका", "Combine Harvester", "आवाजाने बुक करा", "JCB & More"];

export default function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="relative -mt-1 overflow-hidden border-y border-leaf/10 bg-white py-5">
      <div className="marquee flex w-max gap-10 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="font-display flex items-center gap-10 text-2xl font-bold text-pine/80">
            {t}
            <span className="text-saffron">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
