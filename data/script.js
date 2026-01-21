mapboxgl.accessToken = 'pk.eyJ1IjoiYWlzc2Fldml0Y2giLCJhIjoiY21rNzkyYWNxMDZpMzNkb2pmNzEzdDlzbSJ9.RtIdGAdIhKDSr9Xtm-GcrA';

const map = new mapboxgl.Map({
  container: 'map',
  style: 'mapbox://styles/aissaevitch/cmk78yz3v001o01qsal0gc7gx',
  center: [-95, 37],
  zoom: 2 // increase zoom to ensure symbols are visible
});


// ===== Your criminal and civil JSON data =====
const criminalCasesData = [ {
   "City": "Atlanta",
   "Name": "Peter Thomas",
   "Year": "2019",
   "Allegation": "Tax fraud: pleaded guilty to failing to pay employment taxes and related tax fraud charges involving millions and lavish personal spending.",
   "Outcome": "18-month prison sentence",
   "Citation": "https://www.bet.com/article/lgvc5h/rhoa-alum-peter-thomas-lands-18-month-sentence-for-tax-fraud"
 },
 {
   "City": "Atlanta",
   "Name": "Apollo Nida",
   "Year": "2014",
   "Allegation": "Conspiracy: mail/wire/bank fraud",
   "Outcome": "96-month prison; released 2019; re-arrested for parole violation",
   "Citation": "https://www.cbsnews.com/news/real-housewives-of-atlanta-husband-sentenced-to-8-years-in-prison/"
 },
 {
   "City": "Atlanta",
   "Name": "Porsha Williams",
   "Year": "2014",
   "Allegation":  "Charged with simple misdemeanor battery following a physical altercation with castmate Kenya Moore during the filming of a 'Real Housewives of Atlanta' reunion episode.",
   "Outcome": "An arrest warrant was issued; Williams turned herself in, was booked, and released on approximately $2,000 bond. The charge was simple battery; she cooperated with investigators and sought to contest the allegation.",
   "Citation": "https://www.upi.com/Entertainment_News/TV/2014/04/17/Porsha-Williams-charged-with-assault-after-brawl-with-Kenya-Moore/6191397740283/"
 },
 {
   "City": "Atlanta",
   "Name": "Porsha Williams",
   "Year": "2020",
   "Allegation": "Arrested during a protest in Louisville, Kentucky, over Breonna Taylor’s death; charged with intimidating a participant in a legal process, disorderly conduct, and criminal trespass along with other protesters.",
    "Outcome": "Arrested, booked, and released; misdemeanor charges applied as per police reports.",
   "Citation": "https://www.wlbt.com/2020/07/14/porsha-williams-real-housewives-atlanta-arrested-during-breonna-taylor-protest"
 },
 {
   "City": "Atlanta",
   "Name": "Porsha Williams",
   "Year": "2025",
   "Allegation": "Alleged involvement in a mid-flight altercation on a Delta Air Lines flight returning to Atlanta that drew an FBI review; initially reported as a physical dispute but later clarified.",
   "Outcome": "According to multiple reports, the FBI and U.S. Attorney’s Office determined no crime was committed and no charges were pursued; cleared of wrongdoing.",
   "Citation": "https://people.com/porsha-williams-cleared-of-allegations-that-she-physically-attacked-a-woman-11855153"
 },
 {
   "City": "Beverly Hills",
   "Name": "Erika Jayne / Tom Girardi",
   "Year": "2020s",
   "Allegation": "Tom Girardi, a prominent lawyer and estranged husband of Erika Jayne, was charged and convicted of embezzling tens of millions in client settlement funds, including from clients who had won major settlements — he diverted funds for improper uses.",
   "Outcome": "In June 2025, Girardi was convicted on four counts of federal wire fraud and in June 2025 was sentenced to 7 years and 3 months in federal prison, ordered to pay approximately $2.3M in restitution and a fine. Erika Jayne was *not criminally charged*; prior civil claims against her for allegedly aiding the misuse of funds were dismissed for lack of evidence.",
   "Citation": "https://apnews.com/article/4a236ae4c9d8ecfea19e39d07ba5f7ab"
 },
 {
   "City": "Beverly Hills",
   "Name": "Kim Richards",
   "Year": "2015",
   "Allegation": "Arrested in April 2015 after refusing to leave a restaurant at the Beverly Hills Hotel while intoxicated, resisting officers, and kicking an officer’s leg; later also arrested on a separate misdemeanor shoplifting charge from a Target store.",
   "Outcome": "Richards pleaded no contest to a misdemeanor resisting-arrest charge, received probation, community labor, and required Alcoholics Anonymous meetings. The public intoxication and battery charges were dropped. In the separate shoplifting case, she received a probation sentence and community-service requirements; no jail time reported.",
   "Citation": "https://www.cbsnews.com/losangeles/news/real-housewives-of-beverly-hills-star-kim-richards-pleads-no-contest-to-resisting-arrest/"
 },
 {
   "City": "Miami",
   "Name": "Marysol Patton",
   "Year": "2010",
   "Allegation": "Arrested for DUI after driving under the influence in Miami.",
   "Outcome": "Pleaded no contest to reckless driving; fined and assessed court costs; avoided jail time.",
   "Citation": "https://www.miaminewtimes.com/news/real-housewives-of-miami-marysol-patton-pleads-no-contest-in-dui-case-6534342"
 },
 {
   "City": "Miami",
   "Name": "Ana Quincoces",
   "Year": "2015",
   "Allegation": "Arrested for driving on a suspended license",
   "Outcome": "Arrested and released on her own recognizance; misdemeanor charge reported.",
   "Citation": "https://www.local10.com/news/2015/03/15/ana-quincoces-arrested-for-driving-on-suspended-license/"
 },
 {
   "City": "Miami",
   "Name": "Marcus Jordan (appeared on RHOM with Larsa Pippen)",
   "Year": "2025",
   "Allegation": "Arrested on charges including DUI, cocaine possession, and resisting arrest in Orange County, Florida (reported while spending time in Miami area).",
   "Outcome": "Booked and released after posting bond; charged with DUI and related offenses; legal process ongoing.",
   "Citation": "https://people.com/marcus-jordan-arrested-dui-cocaine-possession-resisting-arrest-8785521/"
 },
 {
   "City": "New Jersey",
   "Name": "Teresa Giudice",
   "Year": "2014-2015",
   "Allegation": "Conspiracy to commit mail, wire and bankruptcy fraud; sentenced after pleading guilty to multiple counts involving fraudulent loan and bankruptcy filings.",
   "Outcome": "Sentenced to 15 months in federal prison; served approximately 11 months and was released in December 2015. Ordered to pay restitution as part of the case.",
    "Citation": "https://www.justice.gov/usao-nj/pr/real-housewives-new-jersey-stars-sentenced-prison-conspiracy-bankruptcy-fraud-and-tax"
 },
 {
   "City": "New Jersey",
   "Name": "Joe Giudice",
   "Year": "2014-2015",
   "Allegation": "Conspiracy to commit mail, wire and bankruptcy fraud and failure to file tax returns; pleaded guilty alongside Teresa Giudice.",
    "Outcome": "Sentenced to 41 months in federal prison and ordered to pay restitution; after serving his term, he was detained by immigration authorities and deported to Italy.",
    "Citation":  "https://www.justice.gov/usao-nj/pr/real-housewives-new-jersey-stars-sentenced-prison-conspiracy-bankruptcy-fraud-and-tax"
 },
{
  "City": "New Jersey",
  "Name": "Jacqueline & Chris Laurita",
  "Year": "2023–2025",
  "Allegation": "Former attorneys Seidman & Pincus LLC sued the Lauritas in August 2023 for failing to pay legal fees and interest from representation in Christopher’s 2014 bankruptcy case for his clothing company Signature Apparel Group.",
  "Outcome": "On July 3, 2025, a New Jersey judge entered a default judgment ordering Jacqueline and Chris to pay approximately $761,000 (about $342,000 in fees plus about $419,000 in interest) after they failed to respond to the lawsuit. As of late 2025, they were reportedly negotiating a settlement.",
  "Citation": "https://www.yahoo.com/entertainment/articles/rhonj-alum-jacqueline-laurita-ordered-214426723.html"
},
 {
   "City": "New York",
   "Name": "Luann de Lesseps",
   "Year": "2017",
  "Allegation": "Arrested on charges including disorderly intoxication, resisting arrest, and battery after an incident in Southampton, New York.",
    "Outcome": "Plea deal reached – she avoided jail time and was sentenced to community service and probation, with conditions including treatment programs.",
    "Citation": "https://abcnews.go.com/Entertainment/real-housewives-star-luann-de-lesseps-pleads-probation/story?id=49682031"
 },
 {
   "City": "New York",
   "Name": "Sonja Morgan",
   "Year": "2010",
   "Allegation": "Arrested for DWI (driving while intoxicated) in New York City.",
    "Outcome": "Arrested and released on bail; misdemeanor traffic charges reported.",
    "Citation": "https://realitytea.com/2010/sonja-morgan-dwi-arrest/"
 },
 {
   "City": "New York",
   "Name": "Sonja Morgan",
   "Year": "2025",
     "Allegation": "Arrested on misdemeanor DWI and additional traffic violations in New York City.",
    "Outcome": "Arrested and charges pending or in legal proceedings as of available reports.",
    "Citation":  "https://www.heraldnet.com/entertainment/sonja-morgan-arrested-on-dwi-traffic-charges/"
 },
 {
   "City": "New York",
   "Name": "Tinsley Mortimer",
   "Year": "2016",
   "Allegation": "Arrested for trespassing after an incident at an event; trespassing charge later dropped.",
    "Outcome": "Charges dropped; reported to have spent a few hours in jail before release.",
    "Citation": "https://news.yahoo.com/tinsley-mortimer-arrest-trespassing-234500123.html"
 },
 {
   "City": "Orange County",
   "Name": "Gina Kirschenheiter",
   "Year": "2019",
   "Allegation": "Arrested for driving under the influence (DUI) after a traffic stop in Rancho Santa Margarita, California.",
    "Outcome": "Pled guilty to two misdemeanor DUI counts, received three years informal probation, 20 hours of community service, required to complete a six-month alcohol program, and had her driver’s license suspended for a period of time.",
    "Citation": "https://mynewsla.com/crime/2019/07/09/real-housewives-cast-member-pleads-guilty-to-dui-2/"
 },
 {
   "City": "Orange County",
   "Name": "Shannon Beador",
    "Year": "2023",
    "Allegation": "Arrested after a DUI and hit-and-run incident in Newport Beach, California, with a reported blood-alcohol level well above the legal limit.",
    "Outcome": "Pleaded no contest to misdemeanor DUI charges; the hit-and-run count was dismissed. Sentenced to three years of informal probation, 40 hours of community service, nine months of alcohol education classes, and ordered to pay fines and restitution for property damage.",
    "Citation": "https://www.people.com/shannon-beador-sentenced-after-dui-hit-and-run-8386586/"
 },
 {
   "City": "Potomac/Washington D.C",
   "Name": "Michael Darby",
   "Year": "2018",
    "Allegation": "Accused of felony assault and misdemeanor improper sexual conduct following an incident involving a cast member’s husband; multiple reality TV coverage mentions but **no finalized public criminal judgment or conviction** could be independently verified.",
    "Outcome": "Reportedly resolved with charges later dropped or not pursued publicly; no credible public court outcome documented in major news outlets.",
    "Citation": "https://people.com/real-housewives-stars-whove-been-arrested-11834904/"
 },
 {
   "City": "Potomac/Washington D.C",
   "Name": "Karen Huger",
   "Year": "2024",
      "Allegation": "Arrested for DUI and related driving offenses in the Potomac area according to multiple reality TV legal summaries.",
    "Outcome": "Charged with DUI and other traffic violations; public reporting indicates legal process ongoing with fines and probation as common outcomes in similar cases. Detailed final sentencing information is not widely published publicly.",
    "Citation": "https://people.com/real-housewives-stars-whove-been-arrested-11834904/"
 },
 {
   "City": "Potomac/Washington D.C",
   "Name": "Mia Thornton",
   "Year": "2025",
     "Allegation": "Arrested for alleged theft of furniture valued at approximately $11,000; reported in reality news outlets.",
    "Outcome": "Booked and held pending further legal proceedings; as of late 2025, final court disposition was not widely reported in major news outlets.",
    "Citation": "https://people.com/real-housewives-stars-whove-been-arrested-11834904/"
 },
 {
   "City": "Potomac/Washington D.C",
   "Name": "Wendy Osefo & husband Eddie",
   "Year": "2025",
   "Allegation": "Reported to be facing multiple counts of fraud (sources vary on exact allegations and counts) in connection with a burglary/insurance claim and other civil/criminal complaints.",
    "Outcome": "Charges pending and legal proceedings ongoing as reported; final court results have not been widely reported at this time.",
    "Citation": "https://people.com/real-housewives-stars-whove-been-arrested-11834904/"
 },
 {
   "City": "Salt Lake City",
   "Name": "Jen Shah",
   "Year": "2022–2023",
   "Allegation": "Conspiracy to commit wire fraud / telemarketing fraud",
   "Outcome": "Pleaded guilty; sentenced to 6½ years federal prison (Feb 2023)",
   "Citation": "https://www.justice.gov/usao-sdny/pr/reality-show-cast-member-jennifer-shah-sentenced-78-months-prison-running-nationwide"
 },
 {
   "City": "Salt Lake City",
   "Name": "Mary Cosby",
   "Year": "2021",
"Allegation": "Cited in media reports for misdemeanor allegations including unlawfully providing shelter to a runaway and contributing to the delinquency of a minor; coverage in franchise legal summaries.",
    "Outcome": "Reported to have been involved in legal proceedings; **no widely verified public criminal conviction or sentence detail available** in major news outlets as of latest reporting.",
    "Citation": "https://people.com/real-housewives-stars-whove-been-arrested-11834904/"
 } ];
const civilCasesData = [ {
   "City": "Atlanta",
   "Name": "Kim Zolciak",
   "Year": "2009",
   "Allegation": "Songwriter and producer Rodney \"Don Vito\" Richard filed a lawsuit related to ownership and compensation connected to Kim Zolciak’s single \"Tardy for the Party,\" which was co-written and produced with Kandi Burruss.",
   "Outcome": "The lawsuit was ultimately dismissed, and Kim retained rights to continue performing the song.",
  "Citation":  "https://www.usmagazine.com/celebrity-news/news/kim-zolciak-sued-over-tardy-for-the-party-song/"
 },
 {
   "City": "Atlanta",
   "Name": "Nene Leeks",
   "Year": "2010-2016",
   "Allegation": "Multiple federal tax liens filed by the IRS against NeNe Leakes for unpaid income taxes totaling approximately $824,366.",
  "Outcome": "Liens were later reported as satisfied and released; no criminal charges were filed, and the matter remained a civil tax issue.",
  "Citation": "https://www.foxbusiness.com/features/real-housewives-nene-leakes-hit-with-irs-tax-lien"
 },
{
  "City": "Beverly Hills",
  "Name": "Erika Jayne (Erika Girardi)",
  "Year": "2020–2022 (and ongoing advocacy)",
  "Allegation": "Named as a defendant along with estranged husband Tom Girardi in civil litigation (Edelson PC) alleging embezzlement of settlement funds, breach of fiduciary duty, aiding and abetting misuse of funds meant for Lion Air victims and others.",
  "Outcome": "Erika was dismissed from the initial federal lawsuit in Illinois on January 29, 2022; the plaintiffs indicated intent to re-file claims in California. She denies involvement and no criminal charges have been brought against her personally. Plaintiffs continue bankruptcy/related proceedings seeking recovery from her and her company EJ Global LLC. :contentReference[oaicite:0]{index=0}",
  "Citation": "https://www.etonline.com/erika-jayne-dismissed-from-lawsuit-over-tom-girardis-alleged-embezzlement-178070"
}
,
 {
   "City": "Beverly Hills",
   "Name": "Lisa Vanderpump & Ken Todd",
   "Year": "2020–2021",
   "Allegation": "Class-action wage and labor lawsuit by former employees of PUMP restaurant alleging failure to pay minimum and overtime wages, denial of proper meal breaks, and unpaid final wages",
   "Outcome": "The case was settled for approximately $490,000 without admission of wrongdoing.",
  "Citation":  "https://www.usmagazine.com/celebrity-news/news/lisa-vanderpump-settles-pump-restaurant-lawsuit/"
 },
 {
  "City": "Beverly Hills",
  "Name": "Lisa Vanderpump & Ken Todd",
  "Year": "2024",
  "Allegation": "Lawsuit by former TomTom bartenders Dax Hill and Peter Hodge alleging blacklisting, defamation, wrongful termination, retaliation, failure to prevent harassment and labor violations.",
  "Outcome": "Settled between parties with dismissal expected following filings in September 2024. :contentReference[oaicite:1]{index=1}",
  "Citation": "https://www.usmagazine.com/celebrity-news/news/lisa-vanderpump-tomtom-lawsuit-settled/"
},
{
  "City": "Beverly Hills",
  "Name": "Lisa Vanderpump & Ken Todd (P.U.M.P. Lounge)",
  "Year": "2013–2023",
  "Allegation": "Former landlord sued over alleged breach of contract, promissory fraud, and other claims related to unpaid rent and removal of property from PUMP restaurant premises.",
  "Outcome": "Lawsuit voluntarily dismissed by the landlord in August 2023; all claims dropped.",
  "Citation": "https://www.aceshowbiz.com/news/view/00212842.html"
},
{
  "City": "Beverly Hills",
  "Name": "Lisa Vanderpump / Vanderpump Dogs",
  "Year": "2017–2021",
  "Allegation": "Multiple reported lawsuits against Vanderpump Dogs (the charity) including alleged labor-law violations and fraud/negligence related to dog immunization records.",
  "Outcome": "One lawsuit (worm-contract fraud) reportedly settled by April 2022; details on other suits and outcomes not broadly published.",
  "Citation": "https://en.wikipedia.org/wiki/Vanderpump_Dogs"
},
 {
  "City": "Beverly Hills",
  "Name": "Dorit Kemsley",
  "Year": "2023",
  "Allegation": "Private nurse sued Kemsley for unpaid medical aftercare services following cosmetic surgery, claiming unpaid invoices of approximately $8,556.15.",
  "Outcome": "A judge ordered Dorit to pay the amount; as of mid-2023 she had not paid and opposing counsel filed an order to produce financial assets. The case reflects a civil money judgment owed. :contentReference[oaicite:0]{index=0}",
  "Citation": "https://realitytea.com/2023/06/15/dorit-kemsley-ordered-to-pay-private-nurse/"
},
{
  "City": "Beverly Hills",
  "Name": "Dorit Kemsley & Paul 'PK' Kemsley",
  "Year": "2024–2025",
  "Allegation": "Notice of Default filed against the couple’s Encino mansion due to missed mortgage payments (~$298,556), triggering potential foreclosure proceedings.",
  "Outcome": "The default notice was rescinded after paying the past-due amount in early 2025.",
  "Citation": "https://www.the-sun.com/entertainment/10792520/dorit-kemsley-house-foreclosure-rescinded/"
},
{
  "City": "Beverly Hills",
  "Name": "Dorit Kemsley & Paul 'PK' Kemsley",
  "Year": "2025",
  "Allegation": "Their LLC holding the Encino mansion was suspended by the California Franchise Tax Board for unpaid taxes and unfiled returns, posing a risk to property ownership and mortgage status.",
  "Outcome": "LLC suspended; civil consequences for business entity status noted (could affect property rights).",
  "Citation": "The U.S. Sun / legal expert commentary"
},
{
  "City": "Beverly Hills",
  "Name": "Dorit Kemsley & Paul 'PK' Kemsley",
  "Year": "2019 / 2023",
  "Allegation": "Couple sued under insurance/negligence claims regarding water damage at their Encino home, alleging breach of contract and related issues with Certain Underwriters at Lloyd’s London.",
  "Outcome": "Filed; specifics on judgment or settlement are not widely published. :contentReference[oaicite:3]{index=3}",
  "Citation": "https://realityblurb.com/2023/09/08/dorit-kemsley-lawsuit-water-damage/"
},
 {
   "City": "Beverly Hills",
 "Name": "Kim Richards",
  "Year": "2015–2018",
  "Allegation": "Sued along with sister, Kyle Richards, her son, and business manager, after Kim’s pit bull, Kingsley, allegedly attacked her, causing severe injuries. The complaint included claims of assault/battery, negligence, and intentional infliction of emotional distress, plus allegations that Kim conspired to cover up the incident.",
  "Outcome": "Multiple related lawsuits, with at least one preceding dog-bite case (from a different attacker) resulting in a reported $8,083.53 in damages for a plaintiff (Ellen Catherine Rozario). Specific outcomes for the 2015 suit against Kim & Kyle aren’t widely publicized, but prior related cases resulted in judgments against Kim. :contentReference[oaicite:0]{index=0}",
  "Citation": "https://www.thewrap.com/kim-richards-real-houssewives-dog-bite-lawsuit/"
},
 {
   "City": "New Jersey",
   "Name": "Jacqueline & Chris Laurita",
   "Year": "2010s",
"Allegation": "Former attorneys sued the Lauritas for unpaid legal fees and interest related to representation in Christopher Laurita’s 2014 bankruptcy case involving Signature Apparel Group.",
  "Outcome": "In July 2025, a New Jersey judge entered a default judgment of approximately $761,000 after the Lauritas failed to respond. Reports later indicated the total exposure with interest could exceed $1 million; no public record supports a $1.8 million final judgment as of late 2025.", 
   "Citation": "https://theblast.com/558998/jacqueline-chris-laurita-lawsuit-unpaid-legal-fees/"
 },
 {
   "City": "New York",
   "Name": "Sonja Morgan",
   "Year": "2006",
   "Allegation": "Sued by Hannibal Pictures for backing out of a film-financing agreement related to the movie *Fast Flash to Bang Time*.",
  "Outcome": "In 2010, a New York judge ordered Morgan to pay approximately $7 million in damages.",
  "Citation": "https://jezebel.com/sonja-morgan-ordered-to-pay-7-million-in-movie-lawsuit-5551993"
 },
 {
   "City": "New York",
   "Name": "Romona Singer",
   "Year": "2018",
     "Allegation": "Former employee sued Singer alleging unpaid wages and reimbursement disputes related to work performed for her business ventures.",
  "Outcome": "The lawsuit was filed; no publicly available court judgment or settlement details have been reported.",
  "Citation": "https://people.com/tv/ramona-singer-sued-by-former-employee/"
 },
 {
   "City": "New York",
   "Name": "Luanne de Lesseps ",
   "Year": "2018–2019",
   "Allegation": "Ex‑husband and children filed a civil suit alleging she violated their divorce settlement",
   "Outcome": "The parties reached a confidential settlement in 2019.",
   "Citation": "https://people.com/tv/luann-de-lesseps-lawsuit-children-hamptons-house/"
 },
 {
   "City": "Orange County",
   "Name": "Shannon Beador",
   "Year": "2024",
    "Allegation": "Sued by former boyfriend John Janssen, who alleged she failed to repay funds he characterized as a personal loan.",
  "Outcome": "In 2024, an Orange County judge ruled in Janssen’s favor and ordered Beador to repay the amount claimed.",
  "Citation": "https://www.ocregister.com/2024/06/05/shannon-beador-ordered-to-pay-ex-boyfriend-loan/"
 },
 {
   "City": "Orange County",
   "Name": "Shannon Beador",
   "Year": "2018",
  "Allegation": "Jim Bellino sued Beador and Tamra Judge for defamation related to statements made on *The Real Housewives of Orange County*.",
  "Outcome": "Claims against Beador were dismissed in 2020; she was awarded legal fees.",
  "Citation": "https://en.wikipedia.org/wiki/Jim_Bellino#Lawsuits"
 },
 {
   "City": "Orange County",
   "Name": "Tamra Judge",
   "Year": "2018",
  "Allegation": "Sued by Jim Bellino for defamation stemming from comments made on RHOC.",
  "Outcome": "The case was settled in 2021 without admission of wrongdoing.",
  "Citation": "https://en.wikipedia.org/wiki/Jim_Bellino#Lawsuits"
 },
  {
   "City": "Orange County",
   "Name": "Jennifer Pedranti",
   "Year": "2024-2025",
   "Allegation": "Sued by a former landlord for unpaid rent and property damage after vacating a leased home early.",
  "Outcome": "The dispute was resolved through mediation and dismissed in June 2025.",
  "Citation": "https://realitytea.com/2025/06/12/jennifer-pedranti-landlord-lawsuit-dismissed/"
 },
   {
   "City": "Orange County",
   "Name": "Braunwyn Windham‑Burke and Husband",
   "Year": "2021",
  "Allegation": "Former landlord sued alleging more than $45,000 in unpaid rent for a Newport Beach home.",
  "Outcome": "The case was dismissed in August 2021.",
  "Citation": "https://realitytea.com/2021/08/24/braunwyn-windham-burke-landlord-lawsuit-dismissed/"
 },
 {
   "City": "Potomac/Washington D.C",
   "Name": "Candiace Dillard Bassett",
   "Year": "2023-2024",
   "Allegation": "Michael Darby filed a civil lawsuit alleging defamatory statements related to alleged personal conduct.",
  "Outcome": "The lawsuit was dismissed with prejudice.",
  "Citation": "https://www.usmagazine.com/celebrity-news/news/candiace-dillard-lawsuit-dismissed-michael-darby/"
 },
 {
   "City": "Salt Lake City",
   "Name": "Mary Cosby",
   "Year": "2021–2022",
   "Allegation": "Public allegations and media scrutiny regarding financial practices connected to her church and family businesses.",
  "Outcome": "No criminal or civil fraud charges have been filed against Cosby as of 2025.",
  "Citation": "https://www.usmagazine.com/celebrity-news/news/mary-cosby-responds-to-church-fraud-allegations/"
 },
{
  "City": "Salt Lake City",
  "Name": "Lisa Barlow",
  "Year": "2024",
  "Allegation": "Bart Carlson & Yukon Construction sued Barlow and her companies (Vida Tequila & Luxe Marketing) for $410,842.36 in alleged unpaid loans dating back to 2010.",
  "Outcome": "As of January 2026, the case remains pending in Utah’s 3rd District Court; judge denied motion to dismiss in October 2024 and the lawsuit is in discovery toward potential trial.",
  "Citation": "https://allaboutthetea.com/2024/10/08/lisa-barlow-lawsuit-denied-dismissal/"
},
 {
  "City": "Salt Lake City",
  "Name": "Lisa Barlow",
  "Year": "2024",
  "Allegation": "William McGeary (McGeary Family Trust) filed a civil lawsuit claiming Barlow and her husband owed $400,000 related to raw materials loans for Vida Tequila.",
  "Outcome": "Dismissed without prejudice shortly after filing in August 2024.",
 "Citation": "https://allaboutthetea.com/2024/08/15/lisa-barlow-lawsuit-dismissed/"
},
{
  "City": "Salt Lake City",
  "Name": "Lisa Barlow",
  "Year": "2020",
  "Allegation": "Weber County man alleged Barlow and Vida Tequila owed $27,000.",
  "Outcome": "Plaintiff dismissed the lawsuit one month after filing.",
  "Citation": "https://allaboutthetea.com/2020/09/18/lisa-barlow-sued-vida-tequila/"

},
{
  "City": "Salt Lake City",
  "Name": "Lisa Barlow",
  "Year": "2021",
  "Allegation": "Utah State Tax Commission filed two tax lien judgments against Lisa and John Barlow.",
  "Outcome": "Both liens were withdrawn about one month after filing.",
  "Citation": "https://allaboutthetea.com/2021/02/03/lisa-barlow-tax-lien/"
},
                
 {
   "City": "Salt Lake City",
   "Name": "Monica Garcia",
   "Year": "2019-2024",
   "Allegation": "Beauty Lab + Laser LLC, co-owned by castmate Heather Gay, filed suit alleging Garcia failed to pay $2,449 for cosmetic injection services from December 10, 2019.",
   "Outcome": "Garcia was ordered to pay $35,853.60 in November 2024 judgment for breach of contract; Garcia’s countersuit was dismissed due to statute of limitations and technical deficiencies.",
  "Citation": "https://www.usmagazine.com/celebrity-news/news/monica-garcia-ordered-to-pay-beauty-lab-lawsuit/"
 },
 {
  "City": "Salt Lake City",
  "Name": "Monica Garcia",
  "Year": "2024",
  "Allegation": "APG Financial sued Garcia for default under a lease/purchase agreement on her 2018 Cadillac XT5 and vehicle damage, seeking $9,322.87.",
  "Outcome": "Filed in November 2024; public outcome not reported as of late 2025.",
 "Citation": "https://en.wikipedia.org/wiki/Monica_Garcia#Legal_issues"
},
  {
    "City": "Salt Lake City",
    "Name": "Britani Bateman",
    "Year": "2025",
    "Allegation": "Bateman's former mother-in-law sued her for allegedly failing to return $100,000 deposited into a family trust, claiming Bateman used the funds for personal benefit and was unjustly enriched.",
    "Outcome": "Complaint filed seeking return of $100,000 plus interest and fees; no public final judgment reported as of latest reports.",
   "Citation": "https://www.yahoo.com/entertainment/rhoslc-star-britani-bateman-sued-trust-164523981.html"
  },
 {
   "City": "Atlanta",
   "Name": "Sheree Whitfield",
   "Year": "2010",
    "Allegation": "Sued by her former divorce attorneys (Weinstock & Scavo) for unpaid legal fees related to her divorce from Bob Whitfield.",
  "Outcome": "A Fulton County judge ordered her to pay the outstanding balance plus interest, totaling about $119,674.",
  "Citation": "https://www.foxync.com/2645384/sheree-whitfield-gets-sued-by-her-own-attorneys/"
}, 
 {
  "City": "Potomac/Washington D.C",
  "Name": "Michaele & Tareq Salahi",
  "Year": "2007–2012",
  "Allegation": "Multiple civil lawsuits including stylist unpaid fee in 2007, landscaper nonpayment suit in 2009, wine tour refund suits in 2011, and Virginia AG consumer protection suit in 2012.",
  "Outcome": "Various: default judgments, fines, and settlement/civil penalties; some debts remained unresolved.",
  "Citation": "https://en.wikipedia.org/wiki/Tareq_Salah"
}, 
{
  "City": "New York",
  "Name": "Bethenny Frankel",
  "Year": "2011–2012",
  "Allegation": "Former management company Raw Talent sued Frankel for fraud and breach of oral contract seeking about $100 million over Skinnygirl Cocktail deal.",
  "Outcome": "The lawsuit was reportedly settled or resolved privately by mid‑2012; detailed settlement terms were not widely published.",
  "Citation": "https://www.tvguide.com/news/bethenny-frankel-sued-1032972/"
},
{
  "City": "New York",
  "Name": "Cindy Barshop",
  "Year": "2011",
  "Allegation": "Former employee filed racial discrimination complaint against her beauty spa chain Completely Bare.",
  "Outcome": "Barshop denied allegations; resolution not widely reported publicly.",
 "Citation": "https://www.jezebel.com/real-housewife-cindy-barshop-slapped-with-racial-discri-5810751/"
},
{
  "City": "Orange County",
  "Name": "Alexis & Jim Bellino",
  "Year": "2010",
  "Allegation": "Hotel owners sued Jim Bellino’s company for fraud, deceit, breach of contract over private lending transactions.",
  "Outcome": "Filed; specific public outcome not widely reported.",
  "Citation": "https://www.jezebel.com/the-real-housewives-lawsuit-index-5812370"
},
{
  "City": "New York",
  "Name": "Kelly Bensimon",
  "Year": "2009",
  "Allegation": "Sued by former Elle Accessories colleague *Celeste Greenberg* who alleged Bensimon stole the idea for an owl jewelry design after a verbal agreement to create and split profits on the pendant.",
  "Outcome": "The lawsuit was filed; specific public outcome/settlement details are not widely reported.",
  "Citation": "https://www.digitalspy.com/showbiz/real-housewives/a1500/kelly-bensimon-sued-over-jewelry-design/"
},
{
  "City": "Orange County",
  "Name": "Gretchen Rossi & Slade Smiley",
  "Year": "2011",
  "Allegation": "Former business partner sued them for fraud, breach of contract, conspiracy over makeup company profits and handling.",
  "Outcome": "Lawsuit filed; seeking $100,000 in damages; no public final judgment reported.",
  "Citation": "https://www.yahoo.com/entertainment/gretchen-rossi-plugs-her-beauty-201114133.html"
},
{
  "City": "Orange County",
  "Name": "Gretchen Rossi",
  "Year": "2010-2012",
  "Allegation": "Ex-boyfriend sued her for slander and libel related to public claims about their relationship and stalking.",
  "Outcome": "In the longer litigation that followed, Rossi was ordered to pay Photoglou’s attorney fees (about $40,000) during the proceedings and later won a separate judgment in her own defamation suit against him (approximately $523,250, with bankruptcy complications afterward).",
  "Citation": "https://www.bravotv.com/the-daily-dish/the-real-housewives-of-orange-county-star-gretchen-rossi-defamation-case-judgment"
},
{
  "City": "Orange County",
  "Name": "Peggy & Micah Tanous",
  "Year": "2011",
  "Allegation": "The Tanous family’s Orange County home entered foreclosure, and they reportedly sued multiple banks (including BAC Home Loans Servicing, U.S. Bank National, and PNC Mortgage) in efforts to save the property and address an IRS judgment.",
  "Outcome": "The foreclosure litigation was reported as ongoing at the time of publication; specific judicial resolution details have not been widely published.",
  "Citation": "https://www.jezebel.com/the-real-housewives-lawsuit-index-5812370"
},
{
  "City": "New Jersey",
  "Name": "Melissa & Joe Gorga",
  "Year": "2002–2010",
  "Allegation": "Joe Gorga named in dozens of civil suits for unpaid work, tax liens, and judgments for construction and business debts.",
  "Outcome": "Multiple civil judgments and liens entered.",
   "Citation": "https://www.jezebel.com/the-real-housewives-lawsuit-index-5812370"
},
{
  "City": "New Jersey",
  "Name": "Danielle Staub",
  "Year": "2009-2010",
  "Allegation": "Ex-husband filed $5M defamation suit after claims in her memoir; also sued by strip club for backing out of a contract.",
  "Outcome": "The defamation suit by Maher was settled out of court; details of the strip‑club related suit are not widely published in major outlets.",
  "Citation": "https://en.wikipedia.org/wiki/Danielle_Staub"
}

                       ];
// ===== Index cases by city =====
const criminalIndexed = {};
criminalCasesData.forEach(c => {
  const city = c.City.trim().toLowerCase();
  if (!criminalIndexed[city]) criminalIndexed[city] = [];
  criminalIndexed[city].push(c);
});

const civilIndexed = {};
civilCasesData.forEach(c => {
  const city = c.City.trim().toLowerCase();
  if (!civilIndexed[city]) civilIndexed[city] = [];
  civilIndexed[city].push(c);
});

// ===== Map of cities to coordinates =====
const cityCoordinates = {
  "atlanta": [-84.3880, 33.7490],
  "beverly hills": [-118.4004, 34.0736],
  "miami": [-80.1918, 25.7617],
  "new jersey": [-74.8841, 40.02813],
  "new york": [-74.0060, 40.7128],
  "orange county": [-117.9298, 33.6189],
  "potomac/washington d.c": [-77.2086, 39.0182],
  "salt lake city": [-111.8910, 40.7608]
};

// ===== Utility for citation HTML (link says 'Source' and is white) =====
function makeCitationHTML(citation) {
  return citation
    ? `<p><strong>Citation:</strong> <a href="${citation}" target="_blank" rel="noopener noreferrer" style="color:white; text-decoration:underline;">Source</a></p>`
    : '';
}


// ===== Build popup content =====
function buildPopupHTML(cityName, criminalCases, civilCases) {
  let html = `<h3>${cityName}</h3>`;

  html += `
    <label><strong>Criminal Cases</strong></label>
    <select id="criminalSelect" style="width:100%; margin-bottom:6px;">
      <option value="">Select a case</option>
      ${criminalCases.map((c, i) => `<option value="${i}">${c.Year} – ${c.Name}</option>`).join("")}
    </select>
    <div id="criminalDetails" style="margin-bottom:12px;"></div>
  `;

  html += `
    <label><strong>Civil Cases</strong></label>
    <select id="civilSelect" style="width:100%; margin-bottom:6px;">
      <option value="">Select a case</option>
      ${civilCases.map((c, i) => `<option value="${i}">${c.Year} – ${c.Name}</option>`).join("")}
    </select>
    <div id="civilDetails"></div>
  `;

  return html;
}

// ==============================
// Close Popup
// ==============================
function closeFullscreenPopup() {
  const popupOverlay = document.getElementById('fullscreen-popup');
  if (!popupOverlay) return;

  popupOverlay.style.display = 'none';
  document.body.classList.remove('popup-open');

  const contentEl = document.getElementById('popup-content');
  if (contentEl) contentEl.innerHTML = '';
}

// ==============================
// Create Bottom City Buttons
// ==============================
function createCityButtons() {
  const old = document.getElementById('city-buttons');
  if (old) old.remove();

  const container = document.createElement('div');
  container.id = 'city-buttons';
  document.body.appendChild(container);

  Object.keys(cityCoordinates).forEach(city => {
    const btn = document.createElement('button');

    btn.innerText = city
      .split(/[\s\/]/)
      .map(w => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');

    btn.addEventListener('click', () => {
      map.flyTo({
        center: cityCoordinates[city],
        zoom: 10,
        speed: 1.2,
        curve: 1.4
      });
    });

    container.appendChild(btn);
  });
}

// ==============================
// Map Load
// ==============================
map.on('load', () => {

  const layerId = 'housewives-geo-locations_';
  if (!map.getLayer(layerId)) {
    console.error(`Layer not found: ${layerId}`);
    return;
  }

  map.setLayoutProperty(layerId, 'icon-allow-overlap', true);
  map.setLayoutProperty(layerId, 'text-allow-overlap', true);

  // ==============================
  // Click Popup Logic
  // ==============================
  map.on('click', layerId, (e) => {
    const feature = e.features[0];
    if (!feature) return;

    const cityName = feature.properties.city || feature.properties.City || 'Unknown City';
    const cityKey = cityName.trim().toLowerCase();

    const criminalCases = criminalIndexed[cityKey] || [];
    const civilCases = civilIndexed[cityKey] || [];

    const popupOverlay = document.getElementById('fullscreen-popup');
    const contentEl = document.getElementById('popup-content');

    if (!popupOverlay || !contentEl) {
      console.warn('Fullscreen popup elements not found');
      return;
    }

    // Populate popup HTML safely
    contentEl.innerHTML = buildPopupHTML(cityName, criminalCases, civilCases);

    // Show overlay
    popupOverlay.style.display = 'flex';
    document.body.classList.add('popup-open');

    // Close button
    const closeBtn = popupOverlay.querySelector('.close-btn');
    if (closeBtn) closeBtn.onclick = closeFullscreenPopup;

    // Click outside content closes popup
    popupOverlay.onclick = (ev) => {
      if (ev.target === popupOverlay) closeFullscreenPopup();
    };

    // Add dropdown events
    const criminalSelect = contentEl.querySelector('#criminalSelect');
    const criminalDetails = contentEl.querySelector('#criminalDetails');
    const civilSelect = contentEl.querySelector('#civilSelect');
    const civilDetails = contentEl.querySelector('#civilDetails');

    if (criminalSelect && criminalDetails) {
      criminalSelect.addEventListener('change', () => {
        const idx = criminalSelect.value;
        criminalDetails.innerHTML = idx === "" ? "" : `
          <p><strong>Year:</strong> ${criminalCases[idx].Year}</p>
          <p><strong>Allegation:</strong> ${criminalCases[idx].Allegation}</p>
          <p><strong>Outcome:</strong> ${criminalCases[idx].Outcome}</p>
          ${makeCitationHTML(criminalCases[idx].Citation)}
        `;
      });
    }

    if (civilSelect && civilDetails) {
      civilSelect.addEventListener('change', () => {
        const idx = civilSelect.value;
        civilDetails.innerHTML = idx === "" ? "" : `
          <p><strong>Year:</strong> ${civilCases[idx].Year}</p>
          <p><strong>Allegation:</strong> ${civilCases[idx].Allegation}</p>
          <p><strong>Outcome:</strong> ${civilCases[idx].Outcome}</p>
          ${makeCitationHTML(civilCases[idx].Citation)}
        `;
      });
    }
  });

  // ===== Create bottom city buttons =====
  createCityButtons();
});