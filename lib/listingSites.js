// lib/listingSites.js
//
// The starting list for the admin's Get Listed screen: places to list ATI
// Business Essentials so more sites link to ati-businessessentials.com.
// Same format as the ATI Products site's list, but for a website company:
// our own sites, map listings, agency directories, business directories,
// social profiles, partners and local associations.
//
// Every cost note says only what the source in `source` says. Anything we
// could not confirm says "check on the form". Minutes are rough estimates.
// Whether a listing's link is followed is never guessed here: the screen
// opens the live listing and checks it (lib/listings.js).
//
// asks: keys of the listing kit (FIELDS below) the site's form asks for.
//
// purpose: 'visibility' marks listings that help people find and trust us
// (Google, Bing and Apple maps, the D-U-N-S Number) but aren't links that
// raise the Domain Rating. The screen keeps them out of the rating counts.

const FIELDS = [
  ['businessName', 'Business name'],
  ['legalName', 'Legal name'],
  ['website', 'Website'],
  ['email', 'Contact email'],
  ['phone', 'Phone'],
  ['street', 'Street address'],
  ['city', 'City'],
  ['state', 'State'],
  ['zip', 'ZIP code'],
  ['address', 'Mailing address'],
  ['serviceArea', 'Service area'],
  ['hours', 'Business hours'],
  ['founded', 'Year founded'],
  ['legalStructure', 'Legal structure'],
  ['ownerName', 'Owner or CEO name'],
  ['contactName', 'Contact person'],
  ['categories', 'Categories'],
  ['shortDesc', 'Short description'],
  ['fullDesc', 'Full description'],
  ['logo', 'Logo link'],
];

// Filled in from what ati-businessessentials.com already publishes. The team
// can change any of it on the screen; email, hours, year founded and names
// start empty.
const KIT_DEFAULTS = {
  businessName: 'ATI Business Essentials',
  legalName: 'ATI Business Essentials, LLC',
  website: 'https://ati-businessessentials.com',
  email: '',
  phone: '(800) 360-6115',
  street: '5885 Allison St',
  city: 'Arvada',
  state: 'CO',
  zip: '80001',
  serviceArea: 'United States',
  hours: '',
  founded: '',
  legalStructure: 'LLC',
  ownerName: '',
  contactName: '',
  categories: 'Website design; Search engine optimization (SEO); Marketing agency; Lead management software; Contractor safety compliance',
  shortDesc: 'ATI Business Essentials builds and looks after websites that help contractors and service businesses gain more business. Based in Arvada, Colorado.',
  fullDesc: 'ATI Business Essentials, LLC builds websites that help contractors and service businesses gain more business. The website package includes a custom website, hosting, ongoing SEO, GEO and AEO work, help getting listed on other websites, a monthly report and one login to manage it all, with no long-term contract. We also offer Leads Plus lead and bid tracking, marketing and Google Ads support, contractor safety compliance and website repair. Based in Arvada, Colorado and serving service businesses nationwide, we are a wholly owned subsidiary of ATI Products, LLC.',
  logo: 'https://ati-businessessentials.com/images/ati-business-essentials-logo.webp',
};

const NAP = ['businessName', 'website', 'phone', 'address'];

const SITES = [
  // ---------- our own sites ----------
  { id: 'atiproducts', name: 'ATI Products', domain: 'ati-products.com', start: 'https://www.ati-products.com/', type: 'Our own site', effort: 'easy', cost: 'free', minutes: 5,
    about: 'Our parent company\u2019s site. It already links to us from its home page.',
    steps: ['Nothing to do unless the link check says it is gone.', 'If it is, add a link to https://ati-businessessentials.com back to the footer or About page.'],
    asks: ['website'], listingUrl: 'https://www.ati-products.com/' },
  { id: 'aticp', name: 'ATI Construction Products', domain: 'ati-constructionproducts.com', start: 'https://ati-constructionproducts.com/', type: 'Our own site', effort: 'easy', cost: 'free', minutes: 5,
    about: 'Our sister company\u2019s site. A link to us is in our own hands.',
    steps: ['Add a footer or About page link to https://ati-businessessentials.com on ati-constructionproducts.com.', 'Paste the page that has the link into "Link to our listing".'],
    asks: ['website'], listingUrl: 'https://ati-constructionproducts.com/' },
  { id: 'scaffoldexchange', name: 'Scaffold Exchange', domain: 'scaffoldexchange.com', start: 'https://scaffoldexchange.com/', type: 'Our own site', effort: 'easy', cost: 'free', minutes: 5,
    about: 'Our scaffolding marketplace. A link to us is in our own hands.',
    steps: ['Ask whoever edits scaffoldexchange.com to add a link to https://ati-businessessentials.com in the footer or About page.', 'Paste the page that has the link into "Link to our listing".'],
    asks: ['website'], listingUrl: 'https://scaffoldexchange.com/' },
  { id: 'clientsites', name: 'Websites we build for clients', domain: '', start: 'https://ati-businessessentials.com/websites', type: 'Our own site', effort: 'easy', cost: 'free', minutes: 5,
    about: 'A small "Website by ATI Business Essentials" link in the footer of each site we build. Ask the client first. Use "+ Add a site" to follow each one on its own.',
    steps: ['Get the client\u2019s OK for a footer credit.', 'Add the link when the site launches.', 'Add that website to this list with "+ Add a site" so its link gets checked.'],
    asks: ['businessName', 'website'] },

  // ---------- free map listings ----------
  { id: 'google', purpose: 'visibility', name: 'Google Business Profile', domain: 'google.com', start: 'https://www.google.com/business/', type: 'Map listing', effort: 'medium', cost: 'free', minutes: 30,
    costNote: 'Free. A profile can be for a storefront or a service area.',
    source: 'https://www.practicalecommerce.com/top-25-local-business-directories',
    about: 'The listing that shows on Google Search and Maps. The most important one for being found.',
    steps: ['Sign in with the company Google account and add the business.', 'Choose "service area" and list the areas you serve if customers don\u2019t visit the office.', 'Finish Google\u2019s verification (it may ask for a video, a call or a postcard).', 'Add the website, phone, hours, logo and photos.'],
    asks: ['businessName', 'website', 'phone', 'street', 'city', 'state', 'zip', 'serviceArea', 'hours', 'categories', 'fullDesc', 'logo'] },
  { id: 'bing', purpose: 'visibility', name: 'Bing Places for Business', domain: 'bingplaces.com', start: 'https://www.bingplaces.com/', type: 'Map listing', effort: 'easy', cost: 'free', minutes: 15,
    costNote: 'Free listing on Bing Search and Maps.',
    source: 'https://www.practicalecommerce.com/top-25-local-business-directories',
    about: 'Bing\u2019s map listing. It also feeds other search tools that use Bing.',
    steps: ['Sign in and claim the existing listing or add a new one.', 'If the Google profile is done first, Bing can import it.', 'Verify and add the logo and hours.'],
    asks: ['businessName', 'website', 'phone', 'address', 'hours', 'categories', 'shortDesc', 'logo'] },
  { id: 'apple', purpose: 'visibility', name: 'Apple Business Connect', domain: 'businessconnect.apple.com', start: 'https://businessconnect.apple.com/', type: 'Map listing', effort: 'medium', cost: 'free', minutes: 20,
    costNote: 'Free. Apple verifies the business before you can edit the place card.',
    source: 'https://www.apple.com/newsroom/2023/01/introducing-apple-business-connect/',
    about: 'The place card on Apple Maps, Siri and other Apple apps.',
    steps: ['Sign in with an Apple Account and register the business.', 'Wait for Apple to verify it, then claim the location.', 'Fill in the place card: website, phone, hours, logo.'],
    asks: ['businessName', 'legalName', 'website', 'phone', 'address', 'hours', 'categories', 'logo'] },

  // ---------- agency directories ----------
  { id: 'clutch', name: 'Clutch', domain: 'clutch.co', start: 'https://clutch.co/', type: 'Agency directory', effort: 'medium', cost: 'free-extras', minutes: 40,
    costNote: 'Free basic profile; paid sponsorship is optional.',
    source: 'https://synup.com/en/learn/top-directories-to-list-your-marketing-agency',
    about: 'One of the best known places businesses look for a web design company. A Clutch profile can also show on its sister sites, The Manifest and Visual Objects. Client reviews matter most here.',
    steps: ['Sign in with LinkedIn and start a company profile.', 'Pick web design and SEO as the main services.', 'Add the logo, description and a few websites we built.', 'Ask two or three happy clients to leave a review.'],
    asks: NAP.concat(['email', 'founded', 'categories', 'fullDesc', 'logo']) },
  { id: 'goodfirms', name: 'GoodFirms', domain: 'goodfirms.co', start: 'https://www.goodfirms.co/get-listed', type: 'Agency directory', effort: 'medium', cost: 'free-extras', minutes: 30,
    costNote: 'Free listing with no card needed. Their team reviews every application and says about 23% are accepted. PRO is $49 a month and optional.',
    source: 'https://www.goodfirms.co/goodfirms-pro',
    about: 'Directory of agencies and software companies, sorted by service.',
    steps: ['Apply for the free listing.', 'Send samples of websites we built, since they review the portfolio.', 'Wait for their team to approve it.'],
    asks: NAP.concat(['email', 'founded', 'categories', 'fullDesc', 'logo']) },
  { id: 'designrush', name: 'DesignRush', domain: 'designrush.com', start: 'https://www.designrush.com/', type: 'Agency directory', effort: 'medium', cost: 'free-extras', minutes: 30,
    costNote: 'Free listing. Sponsorships start at $2,000 a month; skip them.',
    source: 'https://www.designrush.com/sponsorship',
    about: 'Agency directory that businesses search by service, location and price.',
    steps: ['Choose "Submit your agency".', 'Fill in the profile and add samples of our work.', 'They look at the website and reviews before publishing.'],
    asks: NAP.concat(['email', 'founded', 'categories', 'fullDesc', 'logo']) },
  { id: 'upcity', name: 'UpCity', domain: 'upcity.com', start: 'https://upcity.com/', type: 'Agency directory', effort: 'medium', cost: 'free-extras', minutes: 25,
    costNote: 'Free local agency profile. The certified partner plan starts at $100 a month and is optional.',
    source: 'https://g2.com/products/upcity/reviews',
    about: 'Directory of marketing and web design companies for small and local businesses.',
    steps: ['Create the free profile.', 'Add services, location and the website.', 'Ask clients for reviews.'],
    asks: NAP.concat(['email', 'categories', 'shortDesc', 'logo']) },
  { id: 'brightlocal', name: 'BrightLocal Agency Directory', domain: 'brightlocal.com', start: 'https://www.brightlocal.com/agency-directory/claim-your-listing', type: 'Agency directory', effort: 'easy', cost: 'free-extras', minutes: 20,
    costNote: 'Free to claim a listing. U.S. marketing agencies and consultants only. Partner status needs a paid plan.',
    source: 'https://www.brightlocal.com/agency-directory/claim-your-listing',
    about: 'Local businesses use it to find a marketing or SEO company near them.',
    steps: ['Search the directory for our name first and claim it if it is there.', 'If not, make a BrightLocal login and add our agency details.'],
    asks: NAP.concat(['categories', 'shortDesc', 'logo']) },
  { id: 'sortlist', name: 'Sortlist', domain: 'sortlist.com', start: 'https://www.sortlist.com/', type: 'Agency directory', effort: 'medium', cost: 'check', minutes: 25,
    costNote: 'Reports differ on what is free. Check the form before you finish. It is strongest in Europe.',
    source: 'https://marketingltb.com/?p=25780',
    about: 'Matches businesses with agencies. Do the U.S. directories first.',
    steps: ['Start an agency profile.', 'If it asks for payment, stop and note the price here.'],
    asks: NAP.concat(['email', 'categories', 'fullDesc', 'logo']) },
  { id: 'googlepartners', name: 'Google Partners directory', domain: 'google.com', start: 'https://support.google.com/google-ads/answer/9702452', type: 'Agency directory', effort: 'hard', cost: 'free', minutes: 30,
    costNote: 'Free, but only companies with Google Partner status can be listed. Google checks ad performance, ad spend and certifications.',
    source: 'https://support.google.com/google-ads/answer/11410677',
    about: 'Our team already has Google Ads certifications, which is one of the three requirements.',
    steps: ['In the Google Ads manager account, open Admin, then Partners program, and check our badge status.', 'If we qualify, turn on being listed on the Company details page.', 'If not, note what is missing here.'],
    asks: ['businessName', 'website', 'address'] },
  { id: 'crunchbase', name: 'Crunchbase', domain: 'crunchbase.com', start: 'https://www.crunchbase.com/register', type: 'Business directory', effort: 'easy', cost: 'free-extras', minutes: 20,
    costNote: 'Free registered users can add a company profile. Paid plans are optional.',
    source: 'https://support.crunchbase.com/hc/en-us/articles/115011824028-How-do-I-register-for-a-Crunchbase-account',
    about: 'Company database that people and other websites look things up in.',
    steps: ['Search first to see if we are already there.', 'Register, connect a social account, then choose Resources and Create Profile.', 'Add the logo, website, headquarters, industries and description.'],
    asks: ['businessName', 'website', 'city', 'state', 'founded', 'categories', 'shortDesc', 'fullDesc', 'logo'] },

  // ---------- general business directories ----------
  { id: 'dnb', purpose: 'visibility', name: 'Dun & Bradstreet (D-U-N-S Number)', domain: 'dnb.com', start: 'https://www.dnb.com/duns/get-a-duns.html', type: 'Business registry', effort: 'medium', cost: 'free-extras', minutes: 15,
    costNote: 'Free. Normal processing takes up to 30 business days; paying to expedite is optional.',
    source: 'https://www.dnb.com/duns/get-a-duns.html',
    about: 'Many directories and buyers look companies up by D-U-N-S Number. Check first whether ATI already has one.',
    steps: ['Use the D-U-N-S lookup to see if ATI Business Essentials already has a number.', 'If not, request one (choose the free option, not expedited).', 'Answer D&B if they call to confirm the details.'],
    asks: ['legalName', 'address', 'phone', 'ownerName', 'legalStructure'] },
  { id: 'yelp', name: 'Yelp for Business', domain: 'yelp.com', start: 'https://business.yelp.com/', type: 'Business directory', effort: 'easy', cost: 'free-extras', minutes: 15,
    costNote: 'Claiming the page is free; ads are extra.',
    source: 'https://www.practicalecommerce.com/top-25-local-business-directories',
    steps: ['Search Yelp for the business, claim it or add it.', 'Verify by phone or email, then add the website and description.'],
    asks: NAP.concat(['categories', 'shortDesc', 'hours']) },
  { id: 'bbb', name: 'Better Business Bureau', domain: 'bbb.org', start: 'https://www.bbb.org/', type: 'Business directory', effort: 'easy', cost: 'free-extras', minutes: 15,
    costNote: 'Free business listing. BBB accreditation is a separate, paid program.',
    source: 'https://blog.hubspot.com/marketing/tabid/6307/bid/10322/the-ultimate-list-50-local-business-directories.aspx',
    steps: ['Search bbb.org for ATI Business Essentials. Claim the profile or ask to have it added.', 'Make sure the website and phone are right.'],
    asks: NAP.concat(['legalName', 'founded', 'categories']) },
  { id: 'yp', name: 'Yellow Pages', domain: 'yellowpages.com', start: 'https://www.yellowpages.com/', type: 'Business directory', effort: 'easy', cost: 'free-extras', minutes: 15,
    costNote: 'Free listing; advertising is extra.',
    source: 'https://blog.hubspot.com/marketing/tabid/6307/bid/10322/the-ultimate-list-50-local-business-directories.aspx',
    steps: ['Search for the business and claim it, or add a free listing.', 'Add website, hours and categories.'],
    asks: NAP.concat(['hours', 'categories', 'shortDesc']) },
  { id: 'superpages', name: 'Superpages', domain: 'superpages.com', start: 'https://www.superpages.com/', type: 'Business directory', effort: 'easy', cost: 'free-extras', minutes: 10,
    costNote: 'Free listing; premium services are extra.',
    source: 'https://www.practicalecommerce.com/top-25-local-business-directories',
    steps: ['Claim or add the free listing.', 'Check the details match Yellow Pages exactly.'],
    asks: NAP.concat(['hours', 'categories']) },
  { id: 'foursquare', name: 'Foursquare', domain: 'foursquare.com', start: 'https://foursquare.com/', type: 'Business directory', effort: 'easy', cost: 'free', minutes: 10,
    costNote: 'Free to claim the business listing.',
    source: 'https://blog.hubspot.com/marketing/tabid/6307/bid/10322/the-ultimate-list-50-local-business-directories.aspx',
    about: 'Its place data is used by many apps and maps.',
    steps: ['Claim or add the business.', 'Add the website and hours.'],
    asks: NAP.concat(['hours', 'categories']) },
  { id: 'hotfrog', name: 'Hotfrog', domain: 'hotfrog.com', start: 'https://www.hotfrog.com/', type: 'Business directory', effort: 'easy', cost: 'free', minutes: 10,
    costNote: 'Free to add a business.',
    source: 'https://www.synup.com/en/how-to/claim-add-hotfrog-listing',
    steps: ['Search first; if listed, claim it. Otherwise "Add your Business".', 'Fill in the form, then confirm the email Hotfrog sends.'],
    asks: NAP.concat(['categories', 'shortDesc']) },
  { id: 'manta', name: 'Manta', domain: 'manta.com', start: 'https://www.manta.com/', type: 'Business directory', effort: 'easy', cost: 'free-extras', minutes: 10,
    costNote: 'Free listing. Manta\u2019s paid SEO plans start at $299 a month with a six-month minimum; skip them.',
    source: 'https://www.moneycrashers.com/manta-small-business-listing/',
    steps: ['Click "Add Business"; if it says we\u2019re already listed, claim it.', 'Fix the phone, website and description.'],
    asks: NAP.concat(['categories', 'fullDesc', 'founded']) },
  { id: 'merchantcircle', name: 'MerchantCircle', domain: 'merchantcircle.com', start: 'https://www.merchantcircle.com/', type: 'Business directory', effort: 'easy', cost: 'free', minutes: 10,
    costNote: 'Free listing.',
    source: 'https://blog.hubspot.com/marketing/tabid/6307/bid/10322/the-ultimate-list-50-local-business-directories.aspx',
    steps: ['Sign up and claim or add the business.', 'Add the website and description.'],
    asks: NAP.concat(['categories', 'shortDesc']) },
  { id: 'ezlocal', name: 'EZlocal', domain: 'ezlocal.com', start: 'https://ezlocal.com/', type: 'Business directory', effort: 'easy', cost: 'free', minutes: 10,
    costNote: 'Free listing.',
    source: 'https://blog.hubspot.com/marketing/tabid/6307/bid/10322/the-ultimate-list-50-local-business-directories.aspx',
    steps: ['Add or claim the business.', 'Confirm by email.'],
    asks: NAP.concat(['categories', 'shortDesc']) },
  { id: 'localcom', name: 'Local.com', domain: 'local.com', start: 'https://www.local.com/', type: 'Business directory', effort: 'easy', cost: 'free', minutes: 10,
    costNote: 'Claim or create a listing for free.',
    source: 'https://www.woorank.com/en/blog/10-free-us-local-business-listing-sites',
    steps: ['Search for the business; claim it or create a new listing.', 'Add the website.'],
    asks: NAP.concat(['categories']) },

  // ---------- social profiles ----------
  { id: 'linkedin', name: 'LinkedIn company page', domain: 'linkedin.com', start: 'https://www.linkedin.com/company/ati-business-essentials/', type: 'Social profile', effort: 'easy', cost: 'free', minutes: 10,
    costNote: 'Free.',
    about: 'We already have this page. Make sure it shows the new website message and links to ati-businessessentials.com.',
    steps: ['Open the page and check the website link.', 'Update the description to match the listing kit.', 'Press "I see our link" when it is right.'],
    asks: ['website', 'categories', 'shortDesc', 'fullDesc', 'logo'], listingUrl: 'https://www.linkedin.com/company/ati-business-essentials/' },
  { id: 'facebook', name: 'Facebook page', domain: 'facebook.com', start: 'https://www.facebook.com/ATIBusinessEssentials', type: 'Social profile', effort: 'easy', cost: 'free', minutes: 5,
    costNote: 'Free.',
    about: 'We already have this page. Make sure its About section links to ati-businessessentials.com.',
    steps: ['Open the About section and check the website link.', 'Update the description to match the listing kit.', 'Press "I see our link" when it is right.'],
    asks: ['website', 'phone', 'shortDesc'], listingUrl: 'https://www.facebook.com/ATIBusinessEssentials' },
  { id: 'instagram', name: 'Instagram profile', domain: 'instagram.com', start: 'https://www.instagram.com/atibusinessessentials/', type: 'Social profile', effort: 'easy', cost: 'free', minutes: 5,
    costNote: 'Free.',
    about: 'We already have this profile. Make sure the bio links to ati-businessessentials.com.',
    steps: ['Edit the profile and check the website link.', 'Press "I see our link" when it is right.'],
    asks: ['website', 'shortDesc'], listingUrl: 'https://www.instagram.com/atibusinessessentials/' },
  { id: 'youtube', name: 'YouTube channel links', domain: 'youtube.com', start: 'https://studio.youtube.com/', type: 'Social profile', effort: 'easy', cost: 'free', minutes: 10,
    costNote: 'Free.',
    steps: ['In YouTube Studio, open Customization and add a link to https://ati-businessessentials.com.', 'Paste the channel\u2019s About page into "Link to our listing".'],
    asks: ['website', 'shortDesc'] },

  // ---------- partners ----------
  { id: 'sitedocs', name: 'SiteDocs', domain: 'sitedocs.com', start: 'https://www.sitedocs.com/', type: 'Partner', effort: 'hard', cost: 'free', minutes: 15,
    costNote: 'Free to ask; it\u2019s their decision.',
    about: 'We offer SiteDocs safety software. Ask whether SiteDocs lists its partners and can add us.',
    steps: ['Ask our SiteDocs contact whether they have a partner page.', 'If they do, ask for ATI Business Essentials with a link to https://ati-businessessentials.com/safety-compliance-software.'],
    asks: ['businessName', 'website', 'phone', 'shortDesc', 'logo'] },

  // ---------- paid memberships ----------
  { id: 'arvadachamber', name: 'Arvada Chamber of Commerce', domain: 'arvadachamber.org', start: 'https://arvadachamber.org/', type: 'Association', effort: 'hard', cost: 'paid', minutes: 30,
    costNote: 'Membership runs from about $400 a year up to $20,000 sponsorship levels; members are listed in its member directory.',
    source: 'https://citylifestyle.com/articles/arvada-chamber-of-commerce',
    about: 'Our headquarters\u2019 local chamber. Members appear in its online member directory.',
    steps: ['Check the current membership levels on arvadachamber.org.', 'It costs money, so get approval before joining.'],
    asks: ['businessName', 'website', 'email', 'phone', 'address', 'contactName', 'shortDesc'] },
];

// Sites the automatic check can't read: they block checkers, need a sign-in,
// or (like YouTube) load their links only when someone opens a panel. The
// check skips them; someone opens the listing, looks for our website link and
// presses "I see our link".
const HAND_CHECK = ['facebook', 'linkedin', 'instagram', 'bbb', 'yelp', 'youtube'];
SITES.forEach((s) => { if (HAND_CHECK.indexOf(s.id) > -1) s.handCheck = true; });

module.exports = { SITES, FIELDS, KIT_DEFAULTS };
