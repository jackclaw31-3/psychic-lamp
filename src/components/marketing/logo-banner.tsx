export function LogoBanner() {
  const platforms = [
    "Shopify", "WooCommerce", "BigCommerce", "TikTok Shop", "Amazon", "Etsy",
  ];

  return (
    <section className="py-12 border-y border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-muted-foreground mb-8">
          Trusted by e-commerce brands on
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {platforms.map((p) => (
            <div key={p} className="text-muted-foreground/40 font-semibold text-lg tracking-tight hover:text-muted-foreground/60 transition-colors">
              {p}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
