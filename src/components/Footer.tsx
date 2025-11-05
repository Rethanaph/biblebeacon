const Footer = () => {
  return (
    <footer className="py-4 border-t mt-auto">
      <div className="container mx-auto px-4 text-center">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} BibleBeacon. All rights reserved. Created by Rute Naftal Mucavele.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
