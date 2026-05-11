const DownloadSection = () => {
  return (
    <section className="py-24 flex flex-col items-center justify-center px-6 text-center">
      <p className="font-script text-2xl text-gold-light mb-2">Remember This Day</p>
      <h2 className="font-display text-3xl md:text-4xl mb-4 text-glow-warm text-cream">
        Save The Date
      </h2>
      <p className="font-body text-muted-foreground mb-10 max-w-md">
        Download your personal invitation to keep this special date close to your heart.
      </p>

      <button className="gradient-btn px-16 py-5 rounded-xl font-display text-sm tracking-widest uppercase">
        Download Invitation
      </button>

      <div className="mt-24 text-center">
        <div className="w-20 h-px mx-auto mb-6 bg-gradient-to-r from-transparent via-gold to-transparent" />
        <p className="font-script text-4xl text-gold-light mb-2">Lydia & Eyuel</p>
        <p className="font-body text-xs text-muted-foreground mt-3 tracking-widest uppercase">
          28 · 12 · 2025
        </p>
      </div>
    </section>
  );
};

export default DownloadSection;
