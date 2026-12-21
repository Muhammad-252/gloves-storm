/**
 * Card images for the product cards on the Team Uniforms sport pages (/sports/...) and the
 * decoration service pages (/services/...). They replace the product's own first photo on
 * that page only, so each sport shows its own sport and each service shows its kind of work,
 * while the product pages and the Sportswear category keep their own photos.
 *
 * Free Unsplash photos used as placeholders until branded photos are ready. Keep every
 * photo unique across all pages and different from the product photos in Supabase.
 */
export interface CardImage {
  src: string;
  alt: string;
}

const u = (id: string) => `https://images.unsplash.com/photo-${id}?q=80&w=900&auto=format&fit=crop`;

/** Page path -> product slug -> card image */
export const LANDING_CARD_IMAGES: Record<string, Record<string, CardImage>> = {
  "/sports/soccer-uniforms": {
    "custom-tracksuits": { src: u("1598881034666-6d3443d4b1bc"), alt: "Soccer team in matching training wear" },
    "custom-quarter-zip-tops": { src: u("1765046804547-06375f9a707b"), alt: "Soccer team in matching kit" },
    "custom-sports-socks": { src: u("1606925797300-0b35e9d1794e"), alt: "Soccer player socks and kit in action" },
    "custom-training-jerseys": { src: u("1600077063877-22118d6290eb"), alt: "Soccer players training in team jerseys" },
  },
  "/sports/american-football-uniforms": {
    "custom-compression-base-layer-top-manufacturer": { src: u("1761258772385-66e51635cf84"), alt: "Football player in game gear" },
    "custom-tracksuits": { src: u("1768879045902-6412996b9d51"), alt: "Football team in matching training wear" },
    "custom-quarter-zip-tops": { src: u("1537882111161-c3379a777c8b"), alt: "Football team in matching kit" },
    "custom-sports-socks": { src: u("1631490238089-0e2ca174a876"), alt: "Football player socks and kit in action" },
    "custom-training-jerseys": { src: u("1488474739786-757973c2dff6"), alt: "Football players training in team jerseys" },
  },
  "/sports/basketball-uniforms": {
    "custom-tracksuits": { src: u("1513635625218-6956bc843133"), alt: "Basketball team in matching training wear" },
    "custom-quarter-zip-tops": { src: u("1521830101529-057b1dfd9784"), alt: "Basketball team in matching kit" },
    "custom-sports-socks": { src: u("1749743823062-df9d9de55e94"), alt: "Basketball player socks and kit in action" },
    "custom-training-jerseys": { src: u("1519766304817-4f37bda74a26"), alt: "Basketball players training in team jerseys" },
  },
  "/sports/baseball-uniforms": {
    "custom-tracksuits": { src: u("1770668952034-43b606a342c3"), alt: "Baseball team in matching training wear" },
    "custom-quarter-zip-tops": { src: u("1591444539769-2518e73d1090"), alt: "Baseball team in matching kit" },
    "custom-sports-socks": { src: u("1775436558791-43527af4f498"), alt: "Baseball player socks and kit in action" },
    "custom-training-jerseys": { src: u("1525571296628-8c2ee4e47321"), alt: "Baseball players training in team jerseys" },
  },
  "/sports/softball-uniforms": {
    "custom-baseball-uniforms": { src: u("1774285712704-a0033f95950f"), alt: "Softball batter in team uniform" },
    "custom-baseball-pants": { src: u("1774748648820-f6b9184a34f9"), alt: "Softball players in uniform pants" },
    "custom-tracksuits": { src: u("1651329006282-d20e78a0216e"), alt: "Softball team in matching training wear" },
    "custom-quarter-zip-tops": { src: u("1774285947015-885edb5e04a7"), alt: "Softball team in matching kit" },
    "custom-sports-socks": { src: u("1718218306675-d3af9d304807"), alt: "Softball player socks and kit in action" },
    "custom-training-jerseys": { src: u("1774285712636-11b8e51d1287"), alt: "Softball players training in team jerseys" },
  },
  "/sports/volleyball-uniforms": {
    "custom-sports-shorts": { src: u("1547347298-4074fc3086f0"), alt: "Volleyball players in team shorts" },
    "custom-tracksuits": { src: u("1786025148329-4394be9538c4"), alt: "Volleyball team in matching training wear" },
    "custom-quarter-zip-tops": { src: u("1567781830902-685fb3401f1d"), alt: "Volleyball team in matching kit" },
    "custom-sports-socks": { src: u("1728971121202-04896f2a35a4"), alt: "Volleyball player socks and kit in action" },
    "custom-training-jerseys": { src: u("1728968920002-4225a376499a"), alt: "Volleyball players training in team jerseys" },
  },
  "/sports/ice-hockey-jerseys": {
    "custom-tracksuits": { src: u("1547054731-f9974ff86ece"), alt: "Ice hockey team in matching training wear" },
    "custom-quarter-zip-tops": { src: u("1586348274214-06dfb3c8bbb4"), alt: "Ice hockey team in matching kit" },
    "custom-sports-socks": { src: u("1486128105845-91daff43f404"), alt: "Ice hockey player socks and kit in action" },
    "custom-training-jerseys": { src: u("1616041042832-24ee0dff18d4"), alt: "Ice hockey players training in team jerseys" },
  },
  "/sports/field-hockey-uniforms": {
    "custom-training-jerseys": { src: u("1554539484-e4fab56d4a5c"), alt: "Field hockey players in team jerseys" },
    "custom-sports-shorts": { src: u("1537751181166-be1708a8ec4f"), alt: "Field hockey player in team skort and top" },
    "custom-sports-socks": { src: u("1680010090584-5004654f7b37"), alt: "Field hockey player socks and shin guards" },
    "custom-tracksuits": { src: u("1540862758454-694a03e98110"), alt: "Field hockey teams in match kit" },
    "custom-quarter-zip-tops": { src: u("1639509249768-cbf320b9dec7"), alt: "Field hockey players in club kit" },
  },
  "/sports/rugby-uniforms": {
    "custom-tracksuits": { src: u("1574602904329-56e2f95fb15e"), alt: "Rugby team in matching training wear" },
    "custom-quarter-zip-tops": { src: u("1512299286776-c18be8ed6a1a"), alt: "Rugby team in matching kit" },
    "custom-sports-socks": { src: u("1558151507-c1aa3d917dbb"), alt: "Rugby player socks and kit in action" },
    "custom-training-jerseys": { src: u("1532161388762-e4694f382a0e"), alt: "Rugby players training in team jerseys" },
  },
  "/sports/cricket-uniforms": {
    "custom-tracksuits": { src: u("1785906359458-a03460ad7073"), alt: "Cricket team in matching training wear" },
    "custom-quarter-zip-tops": { src: u("1644984785609-676ed703333e"), alt: "Cricket team in matching kit" },
    "custom-sports-socks": { src: u("1785906359814-d4c467499076"), alt: "Cricket player socks and kit in action" },
    "custom-training-jerseys": { src: u("1584223373772-16f6ccf0ffa1"), alt: "Cricket players training in team jerseys" },
  },
  "/sports/tennis-apparel": {
    "custom-polo-shirts": { src: u("1758040252389-47b48246fecb"), alt: "Tennis player serving in a polo" },
    "custom-training-jerseys": { src: u("1637071692126-d0ee7df18271"), alt: "Tennis player in a training top" },
    "custom-sports-shorts": { src: u("1545809074-59472b3f5ecc"), alt: "Tennis player in tennis shorts" },
    "custom-sports-bras": { src: u("1774459295077-9cc07d15ff1a"), alt: "Tennis player in a tennis dress" },
    "custom-quarter-zip-tops": { src: u("1614743758466-e569f4791116"), alt: "Tennis player in team apparel" },
    "custom-sports-socks": { src: u("1545151414-8a948e1ea54f"), alt: "Tennis player on court" },
  },
  "/sports/badminton-apparel": {
    "custom-training-jerseys": { src: u("1722087642932-9b070e9a066e"), alt: "Badminton player in a printed jersey" },
    "custom-sports-shorts": { src: u("1784881650480-f6e4ee94364b"), alt: "Badminton player in team shorts" },
    "custom-polo-shirts": { src: u("1599391398131-cd12dfc6c24e"), alt: "Badminton player in match apparel" },
    "custom-tracksuits": { src: u("1626224583764-f87db24ac4ea"), alt: "Badminton player in team kit" },
    "custom-sports-socks": { src: u("1761286753703-570ed91dd90e"), alt: "Badminton player on court" },
  },
  "/sports/cycling-jerseys": {
    "custom-compression-base-layer-top-manufacturer": { src: u("1545575439-3261931f52f1"), alt: "Cycling rider in a fitted jersey" },
    "custom-windbreaker-jackets": { src: u("1605050825077-289f85b6cf43"), alt: "Cycling riders in team kit" },
    "custom-sports-socks": { src: u("1628440167042-197d8eb88929"), alt: "Cycling rider in kit and socks" },
    "custom-training-jerseys": { src: u("1517649763962-0c623066013b"), alt: "Cycling team riders in jerseys" },
  },
  "/services/custom-screen-printing": {
    "custom-heavyweight-t-shirts": { src: u("1586939972395-e6252c703f1b"), alt: "Screen printing ink on a press" },
    "custom-oversized-t-shirts": { src: u("1643216672038-ac3776e8b80b"), alt: "Screen printing a garment by hand" },
    "custom-hoodies": { src: u("1456456496250-d5e7c0a9b44d"), alt: "Pulling a print through a silk screen" },
    "custom-zip-up-hoodies": { src: u("1663433567177-9f94be0bff4c"), alt: "Screen printing on a carousel press" },
    "custom-sweatshirts": { src: u("1643216674491-33878507b402"), alt: "Screen printer flooding ink" },
    "custom-sweatpants": { src: u("1773525912489-9e04df48f639"), alt: "Red plastisol ink on a screen" },
    "custom-mens-stringer-tank-top-manufacturer": { src: u("1558705232-4e2c245163e5"), alt: "Printing a design through a screen" },
    "custom-training-jerseys": { src: u("1785829413336-961bb0f6a594"), alt: "Finished screen printed t-shirt" },
  },
  "/services/puff-printing": {
    "custom-hoodies": { src: u("1777899051838-cd96dad8fb31"), alt: "Hoodie with raised back print" },
    "custom-zip-up-hoodies": { src: u("1773984159844-35cba1600d92"), alt: "Hoodie with large back text print" },
    "custom-sweatshirts": { src: u("1698684420707-33f4433f8bd8"), alt: "Hoodie with printed back text" },
    "custom-oversized-t-shirts": { src: u("1636047250452-6772f6144b3d"), alt: "T-shirt with raised back graphic" },
    "custom-heavyweight-t-shirts": { src: u("1621951833860-c1ceea369593"), alt: "Raised puff print lettering close-up" },
    "custom-sweatsuit-sets": { src: u("1772311994352-147b2bc091b3"), alt: "Fleece hoodie with chest print" },
    "custom-flared-sweatpants": { src: u("1625880014195-928b3ee7008b"), alt: "All-over printed hoodie" },
    "custom-embroidered-caps": { src: u("1787027268708-8b98f51d6f62"), alt: "Cap with raised front lettering" },
  },
  "/services/dye-sublimation-printing": {
    "custom-soccer-kits": { src: u("1765791277994-33e886a83a9d"), alt: "All-over sublimated soccer jersey" },
    "custom-basketball-uniforms": { src: u("1551479460-5e76c686816a"), alt: "Sublimated basketball jerseys" },
    "custom-baseball-uniforms": { src: u("1773355578777-7cbbff303bdf"), alt: "Baseball jerseys with printed names and numbers" },
    "custom-american-football-uniforms": { src: u("1791480036293-9618bf14f7f7"), alt: "Player in a printed football jersey" },
    "custom-volleyball-uniforms": { src: u("1649520937981-763d6a14de7d"), alt: "Printed team jerseys" },
    "custom-ice-hockey-jerseys": { src: u("1783636748466-123b9c5b8f7f"), alt: "Hockey jerseys hanging in a locker room" },
    "custom-compression-base-layer-top-manufacturer": { src: u("1771344164946-61fa9e4d0212"), alt: "Sublimated jersey with printed graphics" },
    "custom-mma-fight-shorts": { src: u("1773355579207-4bc7a0915e74"), alt: "Printed team jerseys on display" },
  },
  "/services/custom-embroidery": {
    "custom-embroidered-caps": { src: u("1657668282135-b620193e7801"), alt: "Cap being embroidered on a machine" },
    "custom-polo-shirts": { src: u("1780587599566-59d62687805c"), alt: "Small embroidered logo on a shirt" },
    "custom-hoodies": { src: u("1772351720165-d9218e428cf0"), alt: "Embroidery hoop stitching a logo" },
    "custom-quarter-zip-tops": { src: u("1758813531001-3af022b8f449"), alt: "Embroidered lettering on a garment" },
    "custom-tracksuits": { src: u("1770453676391-90fb980543e5"), alt: "Multi-head embroidery machine" },
    "custom-team-jackets": { src: u("1783070610434-0a58f21852bd"), alt: "Embroidery needle stitching fabric" },
    "custom-beanies": { src: u("1773166030553-0e81e2fd7226"), alt: "Embroidery machine thread guides" },
    "custom-sweatshirts": { src: u("1772351721250-58367a2aecba"), alt: "Logo stitched in an embroidery hoop" },
  },
  "/services/chenille-tackle-twill": {
    "custom-team-jackets": { src: u("1760458955495-9712cc8f79c0"), alt: "Varsity jacket with chenille letter" },
    "custom-hoodies": { src: u("1771310972919-b91ef93d08ef"), alt: "Letterman jackets with chenille patches" },
    "custom-sweatshirts": { src: u("1771310972800-f4878291b231"), alt: "Letterman jacket with chenille patches" },
    "custom-american-football-uniforms": { src: u("1782132048063-8b5652a15d29"), alt: "Varsity jacket with chenille back patch" },
    "custom-baseball-uniforms": { src: u("1782132044854-5fb970577866"), alt: "Varsity jacket with chenille back graphic" },
    "custom-ice-hockey-jerseys": { src: u("1682354163828-d1d56c380431"), alt: "Varsity jacket with chenille letter" },
  },
  "/services/custom-patches": {
    "custom-hoodies": { src: u("1775592231472-6d8719ccdfe3"), alt: "Jacket with sewn-on patches" },
    "custom-team-jackets": { src: u("1577595353464-ac669bc9de95"), alt: "Jacket with embroidered patches" },
    "custom-windbreaker-jackets": { src: u("1767899315735-7f5cb80384dd"), alt: "Racing jacket with patches" },
    "custom-embroidered-caps": { src: u("1794941437422-7bcdd8bf802a"), alt: "Cap with a leather patch" },
    "custom-beanies": { src: u("1780520813058-f6f80021dd80"), alt: "Assorted embroidered patches" },
    "custom-cargo-pants": { src: u("1767899315764-93569cd1465e"), alt: "Pants with sewn-on patches" },
    "custom-denim-jackets": { src: u("1779896412261-988da02d1307"), alt: "Jacket with pin and patch details" },
    "custom-mma-fight-shorts": { src: u("1790906783951-eade0d67f25d"), alt: "Cap with an embroidered mascot patch" },
  },
  "/services/dtf-printing": {
    "custom-heavyweight-t-shirts": { src: u("1775979654476-89575df179bd"), alt: "Full-color printed t-shirt" },
    "custom-oversized-t-shirts": { src: u("1775817104298-522393e1d72b"), alt: "Oversized t-shirt with full-color print" },
    "custom-hoodies": { src: u("1773848088160-d661527f39a3"), alt: "Hoodie with full-color graphic" },
    "custom-sweatshirts": { src: u("1779040620684-17e2384f2f1e"), alt: "Garment with detailed chest print" },
    "custom-training-jerseys": { src: u("1678872844677-d650b788709b"), alt: "T-shirt with multi-color print" },
    "custom-sports-shorts": { src: u("1790522509399-4e52859c2c17"), alt: "Shirt with detailed photo print" },
    "custom-windbreaker-jackets": { src: u("1790267462097-15d73a7b6a4a"), alt: "T-shirt with small color print" },
    "custom-fleece-mesh-shorts": { src: u("1554568218-0f1715e72254"), alt: "White tee with front print" },
  },
  "/services/acid-wash-garment-dye": {
    "custom-hoodies": { src: u("1609885654455-f81e5a682c87"), alt: "Washed hoodie with back print" },
    "custom-oversized-t-shirts": { src: u("1780565596898-eaca27a6c862"), alt: "Acid wash oversized t-shirt" },
    "custom-heavyweight-t-shirts": { src: u("1780565595413-16c7bc95af74"), alt: "Acid wash t-shirt" },
    "custom-sweatshirts": { src: u("1760411070143-b66ea942a095"), alt: "Garment-dyed sweatshirt" },
    "custom-sweatpants": { src: u("1607860087860-c46e865f6ab0"), alt: "Washed fleece hoodie" },
    "custom-flared-sweatpants": { src: u("1564858775545-e2d21c3ceee0"), alt: "Washed zip hoodie" },
    "custom-baggy-denim-jeans": { src: u("1774413511100-54f34b2912e5"), alt: "Washed baggy jeans" },
    "custom-denim-jackets": { src: u("1715758890151-2c15d5d482aa"), alt: "Washed denim on a rack" },
  },
  "/services/custom-labels-packaging": {
    "custom-hoodies": { src: u("1698934219783-3c002a192aab"), alt: "Hang tag on a garment" },
    "custom-heavyweight-t-shirts": { src: u("1758307886981-3793418ce163"), alt: "Kraft hang tags" },
    "custom-high-waist-seamless-gym-leggings": { src: u("1585221330389-24fb30535ec7"), alt: "Printed branded packaging tape" },
    "custom-sports-bras": { src: u("1716193348750-9e22b67718c6"), alt: "Custom rigid apparel box" },
    "custom-sweatsuit-sets": { src: u("1567570670593-6596d461ad38"), alt: "Apparel in a kraft box" },
    "custom-mens-training-shorts-manufacturer": { src: u("1618381297523-e6c0ab13a5b2"), alt: "Kraft mailer box with label" },
  },
};
