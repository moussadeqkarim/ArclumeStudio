export const categories = ['All','Websites','Shopify','Branding','Product shots','Ads','Social','Motion','Growth'];
export const industries = ['Automotive','Architecture','Fashion','Beauty','Food and beverage','Technology','Hospitality','Professional services'];

// Each stem resolves to the responsive files in media/. Ratios control gallery crops only.
function concept(id,title,industry,category,ratio,alt,objective,description,deliverables,related,featured=0) {
  return {id,slug:id,title,industry,category,ratio,alt,objective,description,deliverables,related,featured,
    images:['growth','flower'].includes(id)?[]:[{image:id+'-detail',alt:title+' — close-up study'}],image:id,mediaType:'image',poster:id,video:null,status:'Concept'};
}
// Portfolio studies. Each preview shows a complete storefront design.
const shops = [
  ['pomme','Pomme','Fashion','Pink handbags and chrome accessories','Help shoppers compare silhouettes and colours.','A pink bag takes centre stage before the collection shows how each shape changes with the finish.'],
  ['nival','Nival','Fashion','Alpine outerwear against snow','Connect a mountain campaign to the jacket selection.','Cold blues carry the light from the slopes into a line-up of technical outerwear.'],
  ['sugo','Sugo','Food and beverage','Italian tomato sauces in red and cream','Make the sauce shelf easy to browse by flavour.','A tomato-red shopfront and illustrated details bring the character of a neighbourhood grocer online.'],
  ['verdure','Verdure','Beauty','Botanical skincare in shades of green','Guide shoppers from ingredients to individual formulas.','Palm leaves frame the range. Close photography brings the texture of the products into view.'],
  ['orbe','Orbe','Fashion','Monochrome silver jewellery with cobalt accents','Show scale on the body before shoppers compare individual pieces.','A close portrait leads into a white product grid where each silver silhouette stands on its own.']
];
const shopId = index => 'shop-'+shops[index % shops.length][0];
export const projects = [
  concept('citrus','Aranciata Italiana','Food and beverage',['Product shots','Branding','Social'],.82,'Condensation on an orange soda can against lavender','Make a citrus drink recognisable in a crowded fridge.','A single orange silhouette sits against lavender. Hard light picks out the beads of condensation.','Can identity, product stills, social launch assets',['grapes','coffee']),
  concept('villa','Casa Vara','Architecture',['Websites','Branding'],1.14,'Low modern villa with a concrete overhang in afternoon sun','Help prospective buyers picture life in a contemporary home.','Low rooflines and a quiet serif headline set the pace for a property browsing experience.','Property landing page, residence index, enquiry flow',['olive','growth'],1),
  concept('fashion','High Noon','Fashion',['Social','Ads','Product shots'],.75,'Red sunglasses and freckled skin in direct sunlight','Introduce a summer eyewear collection through colour.','A low camera angle puts the red frames against a cloudless sky. Tight crops keep the product in view on small screens.','Portrait series, feed crops, story sequence',['flower','olive']),
  concept('shoe','Off Track','Fashion',['Ads','Motion'],1.01,'White running shoe suspended against cobalt blue','Take a performance shoe from a launch poster into motion.','A diagonal sole cuts across oversized lettering. Blue streaks suggest the instant of takeoff.','Launch key visual, motion storyboard',['pace','olive']),
  concept('auto','After the Bend','Automotive',['Ads','Motion'],.95,'Vintage red coupe with chrome trim and round tail lights','Build anticipation for a film about vintage performance cars.','The story starts on chrome, follows the curve of the body and ends on a red tail lamp.','Film treatment, shot list, campaign stills',['wheel','pace']),
  concept('olive','Rivermere','Fashion',['Product shots','Branding'],1.17,'Olive chore jacket on warm ivory','Put fabric and fit first in an independent workwear store.','An isolated jacket and a small wordmark borrow the rhythm of a printed catalogue.','Workwear campaign photography, wordmark',['fashion','shoe']),
  concept('plip','Plip','Food and beverage',['Branding','Product shots'],.87,'Orange packaging with a sweeping cream graphic','Give a delivery box a distinct identity before it opens.','Broad paper curves wrap the edges while the wordmark takes over the lid.','Wordmark, packaging system, unboxing stills',['citrus','soap']),
  concept('grapes','On the Vine','Food and beverage',['Product shots','Social'],.77,'Burgundy grapes covered in droplets','Show the freshness of a harvest at phone scale.','A macro lens turns water and grape skins into a repeating pattern.','Ingredient studies, vertical crops, seasonal posts',['citrus','coffee']),
  concept('growth','Search trends','Professional services',['Growth','Websites'],1.02,'Black contour lines on a white search report','Connect search visibility to qualified enquiries.','An illustrative dashboard pairs SEO and generative engine visibility (GEO) with lead analytics. A proposed automation routes new leads to a CRM for follow-up.','Search audit, analytics dashboard, AI-assisted lead routing, growth strategy',['villa','audio']),
  concept('coffee','Prima Luce','Hospitality',['Product shots','Ads','Social'],.88,'Moka pot and espresso in a sunlit kitchen','Give a boutique hotel a memorable breakfast image.','Warm tile and long shadows put the viewer at a kitchen table just after sunrise.','Hospitality campaign, menu stills, social crops',['grapes','citrus']),
  concept('audio','Mono','Technology',['Product shots'],.82,'Yellow headphones on a matching yellow ground','Show the material differences in a single-colour product.','Metal, padding and matte surfaces separate through reflections in a monochrome set.','Studio lighting study, product photography',['shoe','growth']),
  concept('wheel','Polished','Automotive',['Product shots','Motion'],1.1,'Polished metal spokes reflecting the sky','Make the finish of a wheel the focus of a reveal.','Reflections trace the spokes in a sequence of abstract cuts.','Macro stills, motion boards, detail crops',['auto','audio'],2),
  concept('pace','Pace','Fashion',['Ads','Motion','Social'],1.2,'Sprinter in lime accelerating across cobalt blue','Capture the first explosive step of a sprint.','A low forward lean and a dragged shutter pull the athlete through the frame. Acid yellow separates the runner from the blue track.','Campaign poster, film treatment, social cutdown boards',['shoe','fashion'],3),
  concept('soap','Suds Parlor','Beauty',['Branding','Product shots'],.9,'Golden soap bars with delicate white foam','Communicate a handmade soap’s texture before purchase.','Small bubbles and warm backlight reveal the translucent edges of the bar.','Brand identity, product studies, store imagery',['flower','plip'],4),
  concept('flower','In Bloom','Beauty',['Branding','Social'],.9,'Scarlet anthurium against red with a long shadow','Create a botanical colour study for a fragrance launch.','Red on red leaves the edge of the flower defined by light alone.','Colour direction, campaign still, social teasers',['soap','fashion'],5)
].map((project,index)=>({order:index+1,...project}));

// Supplied films are references. Decimal order places them between existing stills.
function film(id,title,industry,order,alt,description,related,width=720,height=1280,loop=false) {
  return {id,slug:id,title,industry,order,alt,description,related,width,height,
    loop,category:['Motion','Ads','Social'],mediaType:'video',video:[id+'.mp4'],
    image:id,poster:id,images:[],ratio:width/height+.12,featured:0,status:'Visual reference'};
}
projects.push(...shops.map(([slug,title,industry,alt,objective,description],i)=>({
  ...concept(shopId(i),title,industry,['Shopify'],2/3,title+' storefront — '+alt,objective,description,
    'Homepage design, collection layout and editorial art direction',[shopId(i+1),shopId(i+2)]),
  order:100+i,shopTheme:true,images:[],width:1024,height:1536,status:'Independent theme concept'
})));
const drinks='Food and beverage';
// Independent print studies. Keep these together so the Ads filter reads as a poster wall.
const campaigns = [
  ["sanpellegrino","Sanpellegrino Aranciata","Food and beverage","Sun in a Can","A chilled orange and blue Sanpellegrino Aranciata can amid sliced oranges and water droplets.","Make the citrus flavour visible from across the room.","Cold aluminium and sliced oranges sit against the blue of a summer sky."],
  ["glossier","Glossier Balm Dotcom","Beauty","Soft Spot","Pink Glossier Balm Dotcom tube nestled in soft pink fleece.","Give the balm a tactile identity.","A plush paw and soft lettering echo the texture of the balm."],
  ["sony","Sony WH-1000XM5","Technology","Inside the Sound","Black Sony headphones float against a charcoal backdrop.","Draw attention to the shape of the headphones.","Rim light separates the black ear cups from graphite shadows."],
  ["tabasco","Tabasco Original Red Sauce","Food and beverage","Turn Up the Heat","A Tabasco bottle and red chillies against a flaming red backdrop.","Give a small bottle a big presence.","Chillies and radiating red lines frame the familiar diamond label."],
  ["instax","Fujifilm Instax Mini 12","Technology","Keep This One","A pastel blue instant camera with a small print emerging from the top.","Celebrate the moment a photograph becomes a keepsake.","Pastel colours and loose prints turn the camera into a holiday scrapbook."],
  ["oatly","Oatly Barista Edition","Food and beverage","Meet Your Match","A grey Oatly Barista Edition carton pours into iced coffee.","Show how oat milk changes the look of an iced coffee.","The pale swirl in the glass contrasts with heavy hand-cut lettering."],
  ["new-balance","New Balance 530","Fashion","Off the Clock","Silver and white New Balance running shoe suspended over an orange track.","Take a running silhouette beyond the track.","Curved lanes carry the eye around the silver mesh and white sole."],
  ["matcha","Pocky Matcha","Food and beverage","Take a Green Break","A green Pocky Matcha box surrounded by matcha-coated biscuit sticks.","Make a snack break feel playful.","The biscuit sticks extend the lines of the green pack into the background."],
  ["leica","Leica Q3","Technology","Look Closer","A black Leica Q3 camera with a red dot against vivid red.","Bring the viewer close to the camera’s construction.","Red surrounds the black camera body and picks up the small badge above the lens."]
];
campaigns.forEach(([key,product,industry,headline,alt,objective,description],index)=>{
  const id='ad-'+key;
  projects.push({
    id,slug:id,title:product+' · '+headline,industry,alt,objective,description,
    status:'Independent concept · Uncommissioned',category:['Ads'],
    printAd:true,mediaType:'image',image:id,images:[],width:1086,height:1448,
    ratio:.75,order:100+index,featured:0,
    deliverables:'3:4 campaign poster. AI-generated artwork for portfolio use.',
    related:[1,2].map(offset=>'ad-'+campaigns[(index+offset)%campaigns.length][0])
  });
});
function still(id,title,industry,order,width,height,alt,related,category=['Product shots','Ads']) {
  return {id,slug:id,title,industry,order,width,height,alt,related,category,
    image:id,mediaType:'image',images:[],ratio:width/height+.1,
    description:alt,status:'Visual reference'};
}
projects.push(
  still('milkshake','Strawberry Milkshake',drinks,5.4,736,1177,'Strawberries and ribbons of milk surround a pink can on a tiered plinth.',['kiwi','bloom']),
  still('kiwi','Kiwi Splash',drinks,3.3,720,1280,'A suspended Fanta can framed by kiwi slices and sparkling liquid. Artwork credited to @molina.design.',['orange-peel','milkshake']),
  still('cherry','KIKO Milano · Cherry','Beauty',2.3,720,1280,'Cherries and a spiral of red gloss wrap around a lip colour.',['lipss','tints']),
  still('dwears','Dwears · Denim','Fashion',6.2,1080,1280,'A model leans against an oversized denim boot beneath the word Denim.',['mariasha','olive'],['Ads','Social','Branding']),
  still('mariasha','Mariasha','Fashion',12.7,678,1200,'A stack of folded jeans emerges from a white tube.',['dwears','fashion'],['Ads','Product shots']),
  still('bread','The Bread Counter',drinks,14.4,576,1280,'An overhead pattern of loaves, pretzels and croissants. Getty Images / Tanja Ivanova.',['custard','pastry-loop'],['Product shots','Social']),
  still('custard','Custard in Flight',drinks,4.8,714,1280,'Custard spills from a split croissant suspended over a golden surface.',['pastry-loop','bread']),
  still('cookies','Six Fillings',drinks,10.2,853,1280,'Six stacked cookies reveal layers of chocolate and caramel.',['cookie-loop','custard']),
  still('tart','Petit Gâteau','Hospitality',8.2,658,988,'A hand holds a cream-topped dessert against deep burgundy.',['coffee','cookies'],['Product shots','Social']),
  still('kofee','But First Kofee',drinks,1.8,1024,1280,'A sage-green coffee jar sits inside a cracked coffee bean.',['coffee','orange-peel'],['Branding','Product shots','Ads']),
  still('orange-peel','Citrus Cut',drinks,13.5,956,1280,'A strip of torn red paper reveals fresh orange slices across a citrus drink can.',['kiwi','citrus'])
);
projects.push(
  film('cookie-loop','Cookie Stack',drinks,7.8,'Chocolate chip cookies suspended against pink','Chocolate chip cookies float in a vertical stack against a pink backdrop.',['cookies','pastry-loop'],1080,1920,true),
  film('pastry-loop','Croissant Layers',drinks,11.7,'Stacked croissants on a terracotta background','A cut croissant reveals its layers above a stack of pastries.',['custard','cookie-loop'],1080,1920,true),
  film('bloom','Bloom Pop',drinks,1.5,'Watermelon soda can suspended against a pink backdrop','Rotating cans and fruit-coloured backgrounds introduce each flavour before the full range appears.',['dadu','lucky']),
  film('lipss','LIPSS · Dubai Chocolate','Beauty',4.5,'Brown lip treatment surrounded by chocolate and pistachio swirls','A falling shard of chocolate leads into a close-up of the tube, framed by swirls of pistachio cream.',['tints','lifting']),
  film('lucky','Lucky F*ck',drinks,6.5,'Illustrated white energy drink can against pink','The camera follows the rim of the can down to the illustrated characters on each flavour.',['bloom','dadu'],576,864),
  film('lifting','Pink Cream','Beauty',8.5,'Rose-coloured skincare tube with a metallic cap','Soft pink folds echo the texture of the cream between product shots.',['lipss','tints']),
  film('dadu','Dadu Fresh',drinks,10.5,'Fruit juice cans on a pale green background','Colour panels introduce the fruit flavours one by one before the cans come together.',['lucky','bloom']),
  film('tints','Shade Study','Beauty',12.5,'Rows of rose and berry lip colours with ivory caps','A tracking shot moves between rows of lip colours, shifting focus from shade to shade.',['lifting','lipss'])
);
