"""Writes the 9 beginner-vs-pro reel specs (reels/bvp-*.json) and scripts.md."""
import json, sys, pathlib

# Each route: hook (spoken), hookCue (pose change word), points =
# (chapter, spoken story line, word where the pro card lands, beginner card, pro card, tip).
R = [
 dict(n=1, id="dropshipping", name="dropshipping", road="shopify-dropshipping", proof="shop",
  hook="I did over *36 thousand dollars* in sales with dropshipping. And here's what I learned about beginners and pros.",
  points=[
   ("the product", "Most beginners start by selling a product *they* like. But a pro looks for ads that have been running for *weeks*, because if an ad keeps running, it's making money.", "pro",
    "Sells what they like", "Finds ads running for weeks", "long-running ad = it sells"),
   ("the store", "Then the beginner builds a store with fifty products. The pro does the opposite. *One product*, one page, one clear offer.", "pro",
    "50 products, no focus", "One product, one page, one offer", "less choice, more sales"),
   ("the price", "When it's time to set the price, beginners just double the cost. Pros charge about *three times* the cost, because ads and refunds eat the middle.", "Pros",
    "Price = cost x 2", "Price = cost x 3", "ads + refunds eat the middle"),
   ("the ads", "And when the ads start, the beginner bets the whole budget on one video. The pro tests *five* small ones, and keeps the one that *sells*.", "pro",
    "Whole budget, one ad", "5 videos, small budget, keep the winner", "test small, then scale"),
  ]),
 dict(n=2, id="faceless-youtube", name="faceless YouTube", road="faceless-youtube", proof="yt",
  hook="My faceless YouTube channel got over *100 thousand views* in one month. And the gap between beginners and pros is simpler than you think.",
  points=[
   ("the idea", "A beginner makes videos about anything. A pro picks *one topic*, and first studies the videos that already work in it.", "pro",
    "Videos about anything", "One topic, study what already works", "sort the niche by popular"),
   ("the click", "Then the beginner films the video, and thinks of a title at the end. The pro writes the *title and thumbnail first*, because if nobody clicks, nothing else matters.", "pro",
    "Title last", "Title + thumbnail first", "no click, no views"),
   ("the first seconds", "Once someone clicks, the beginner says, hey guys, welcome back. The pro jumps straight to the *payoff*, and keeps that promise fast.", "pro",
    "“Hey guys, welcome back”", "Open with the payoff", "keep the promise early"),
   ("the habit", "And after ten videos, most beginners quit. Pros keep a *schedule*, and check retention after *every* upload.", "Pros",
    "10 videos, then quits", "A schedule + check retention", "YouTube Studio · retention graph"),
  ]),
 dict(n=3, id="print-on-demand", name="print on demand", title="Print on demand", road="print-on-demand",
  hook="Two people start print on demand on the same day. One is a *beginner*. The other thinks like a *pro*.", hookCue="other",
  points=[
   ("the design", "The beginner prints a funny quote for everyone. The pro designs for *one group*, like nurses or dog moms, so it feels made for them.", "pro",
    "A funny quote for everyone", "A design for one group", "nurses · dog moms · fishermen"),
   ("the sample", "Next, the beginner starts selling a shirt they've never seen. The pro orders a *sample first*, to check the print and the fit.", "pro",
    "Never sees the product", "Orders a sample first", "check print + fit"),
   ("the photos", "For the photos, the beginner uses a flat white mockup. The pro shows it *being worn*, in the buyer's real life.", "pro",
    "Flat white mockup", "Shown being worn, in real life", "lifestyle mockups sell"),
   ("the price", "And at the price, the beginner just adds three dollars. The pro counts *every fee* first, printing, shipping, platform, and then sets the price.", "pro",
    "Cost + 3 dollars", "Counts every fee first", "printing + shipping + platform"),
  ]),
 dict(n=4, id="amazon-fba", name="Amazon FBA", road="amazon-fba",
  hook="Two people start selling on Amazon FBA. Same money, same time. But only one of them thinks like a *pro*.", hookCue="only",
  points=[
   ("the product", "The beginner jumps on a hot trend. The pro picks a *boring* product with steady demand, and weak reviews they can *beat*.", "pro",
    "Jumps on a hot trend", "Boring product, steady demand", "weak reviews = your chance"),
   ("the numbers", "Before buying anything, the beginner only looks at the selling price. The pro runs Amazon's *revenue calculator*, with product, shipping, fees and ads.", "pro",
    "Looks at the price only", "Runs the revenue calculator", "product + shipping + fees + ads"),
   ("the supplier", "Then the beginner pays the first supplier they find. The pro gets *samples from three*, and compares them side by side.", "pro",
    "Pays the first supplier", "Samples from 3, compares", "quality before price"),
   ("the listing", "And for the listing, the beginner shoots photos on the kitchen table, while the pro puts the *main benefit* in the first image, because that's what people click.", "pro",
    "Kitchen-table photos", "Main benefit in image 1", "the photo sells the click"),
  ]),
 dict(n=5, id="amazon-fbm", name="Amazon FBM", road="amazon-fbm",
  hook="Amazon FBM looks easy. You just ship from home. But beginners and *pros* do it very differently.", hookCue="But",
  points=[
   ("the start", "The beginner orders a thousand units on day one. The pro starts *small*, ships from home, and tests first.", "pro",
    "Orders 1,000 units", "Starts small, ships from home", "test before you stock up"),
   ("the shipping", "Then the orders come in, and the beginner ships whenever there's time. The pro sets a handling time they can *always* keep, because Amazon tracks late shipments.", "pro",
    "Ships when there's time", "A handling time they always keep", "late shipments hurt the account"),
   ("the labels", "For labels, the beginner queues at the post office. The pro buys them inside Amazon with *Buy Shipping*, which protects them when a carrier is late.", "pro",
    "Labels at the post office", "Amazon Buy Shipping", "protected when the carrier is late"),
   ("the price", "And on price, the beginner tries to be the cheapest. The pro builds shipping *into the price*, and wins with fast, reliable delivery.", "pro",
    "The cheapest on the page", "Shipping in the price, fast delivery", "reliable beats cheap"),
  ]),
 dict(n=6, id="amazon-kdp", name="Amazon KDP", road="amazon-kdp",
  hook="Anyone can publish a book on Amazon KDP. But a *beginner* and a *pro* do it in completely different ways.", hookCue="But",
  points=[
   ("the topic", "The beginner writes the book *they* want. The pro first checks that people are *already buying* similar books, by their best seller rank.", "pro",
    "Writes the book they want", "Checks similar books sell", "best seller rank = demand"),
   ("the cover", "When it's cover time, the beginner makes one in five minutes. The pro studies the *top ten covers* in the niche, and makes one that fits in but stands out.", "pro",
    "A 5-minute cover", "Studies the top 10 covers", "fit in, then stand out"),
   ("the keywords", "At upload, the beginner leaves the keyword boxes empty. The pro fills *all seven*, with phrases buyers really type.", "pro",
    "Keyword boxes empty", "All 7 boxes filled", "what buyers really type"),
   ("the launch", "And on launch day, the beginner hits publish and waits. The pro runs *small ads* from day one, so Amazon learns who the book is for.", "pro",
    "Publishes and waits", "Small ads from day one", "teach Amazon who it's for"),
  ]),
 dict(n=7, id="freelancing", name="freelancing", title="Freelancing", road="freelancing",
  hook="Two freelancers, same skills. One gets *clients*. The other doesn't. Here's why.", hookCue="why",
  points=[
   ("the offer", "The beginner says, I can do everything. The pro sells *one service*, with one clear result. Like, I write product pages for online stores.", "pro",
    "“I can do everything”", "One service, one result", "“I write product pages for stores”"),
   ("the proof", "While the beginner waits for a client to build a portfolio, the pro makes *three sample projects* before anyone even asks.", "pro",
    "Waits for a first client", "3 sample projects first", "proof before clients"),
   ("the pitch", "Then the beginner sends the same copy paste message to everyone. The pro answers the client's *exact problem*, right in the first line.", "pro",
    "Same message to everyone", "Their exact problem, line one", "short and specific"),
   ("the price", "And when it's time to get paid, the beginner charges a tiny hourly rate. The pro charges *per project*, with a clear scope, and raises the price as they grow.", "pro",
    "A tiny hourly rate", "Per project, clear scope", "raise prices as you grow"),
  ]),
 dict(n=8, id="ugc-creator", name="UGC creator", road="ugc-creator",
  hook="Brands pay creators to film videos about their products. But *beginners* and *pros* get very different results.", hookCue="But",
  points=[
   ("the portfolio", "The beginner waits for a brand to send free products. The pro films *three sample ads*, with things they already own.", "pro",
    "Waits for free products", "3 sample ads with own stuff", "start today, at home"),
   ("the hook", "When they hit record, the beginner starts with, hi, I'm Sam. The pro opens with the *problem*, in the first two seconds.", "pro",
    "“Hi, I'm Sam”", "The problem in 2 seconds", "hook first, intro never"),
   ("the pitch", "To find work, the beginner sends, can I work with you? The pro emails a *video idea* made for that brand's product, plus a portfolio link.", "pro",
    "“Can I work with you?”", "A video idea for their product", "+ portfolio link"),
   ("the rates", "And when the brand pays, the beginner gives everything for one fee. The pro charges for the video, and *extra* if the brand runs it as an ad.", "pro",
    "One fee for everything", "Video fee + ad usage extra", "usage rights are worth money"),
  ]),
 dict(n=9, id="digital-products", name="digital products", title="Digital products with AI", road="digital-products-ai",
  hook="You can make a digital product with AI in one afternoon. But here's what separates *beginners* from *pros*.", hookCue="here's",
  points=[
   ("the idea", "The beginner makes something they think is cool. The pro checks what's *already selling*, and makes it better for one type of buyer.", "pro",
    "Something they think is cool", "What's already selling, made better", "one type of buyer"),
   ("the AI", "Then the beginner asks AI for the whole thing, and sells it as it is. The pro uses AI for the *first draft*, then edits and tests it.", "pro",
    "AI makes it, sells as is", "AI first draft, then edit + test", "your examples make it worth it"),
   ("the listing", "On the listing, the beginner shows one cover image. The pro shows *what's inside*, every page, every template.", "pro",
    "One cover image", "Shows what's inside", "every page in the preview"),
   ("the offer", "And after the first sale, the beginner stops. The pro builds a *bundle* of related products, so one buyer can get more.", "pro",
    "One product, then stops", "A bundle of related products", "one buyer, more value"),
  ]),
]

NUM = ["one", "two", "three", "four"]
POSES = [("shrug", "point-up"), ("thinking", "point"), ("arms-crossed", "explain"), ("shrug", "thumbs-up")]

def proof_scenes(kind, name):  # say is replaced by the route hook
    if kind == "shop":
        say = "I did over *36 thousand dollars* in sales with dropshipping. Here's what pros do that beginners *don't*."
        prop = dict(kind="proof", image="assets/results/shopify-dashboard.png", box=[330, 250, 420, 100],
                    source="my store · Analytics · Feb–Nov 2026", value=36, prefix="$", suffix="K+",
                    label="in sales · Feb–Nov 2026", zoomAt="I", numberAt="36")
        stat = dict(label="sales", text="$36K+")
    else:
        say = "My faceless YouTube channel got over *100 thousand views* in one month. Here's what pros do that beginners *don't*."
        prop = dict(kind="proof", image="assets/results/youtube-dashboard.png", box=[0, 0, 0, 0],
                    source="my channel · YouTube Studio · Oct 2026", value=100, suffix="K+",
                    label="views · one month", zoomAt="My", numberAt="100")
        stat = dict(label="views", text="100K+")
    return [dict(say=say, hud="proof", prop=prop, pose="explain", stat=stat)]

def spec(r):
    scenes = []
    title = r.get("title", r["name"])
    if r.get("proof"):
        scenes += proof_scenes(r["proof"], r["name"])
        scenes[0]["say"] = r["hook"]
        if r["proof"] == "yt":
            v = json.load(open("reels/r05v2-faceless-youtube-results.json"))
            scenes[0]["prop"]["box"] = v["scenes"][0]["prop"]["box"]
    else:
        scenes.append(dict(say=r["hook"], hud="beginner vs pro", prop=dict(kind="vstitle", route=title, sub="who gets there first?"),
                           pose="arms-crossed", poses=[dict(at=r["hookCue"], pose="point-up")], stat=dict(label="players", text="2")))
    for i, (hud, say, cue, beg, pro, tip) in enumerate(r["points"]):
        a, b = POSES[i]
        scenes.append(dict(say=say, hud=hud,
                           prop=dict(kind="bvp", round=hud, beginner=beg, pro=pro, tip=tip, proAt=cue),
                           pose=a, poses=[dict(at=cue, pose=b)], stat=dict(label="score", text=f"PRO {i+1}–0"),
                           transition="whip" if i % 2 else "dots"))
    lead = "See? The pro isn't smarter." if r.get("proof") else "Same start, different results. The pro isn't smarter."
    scenes.append(dict(say=f"{lead} They just *know the steps*.", hud="the difference",
                       prop=dict(kind="checklist", title="the-steps.md", rows=["Know what to do", "Do it in order", "Skip the guessing"], badge="plan"),
                       pose="thinking", poses=[dict(at="know", pose="present")], stat=dict(label="secret", text="STEPS"), transition="dots"))
    scenes.append(dict(say=f"That's why we put every step, in order, inside Lanzo's *{r['name']}* route.", hud="the route",
                       prop=dict(kind="phone", image=f"assets/app/hiw/road-{r['road']}.png", tag="MAP", scroll=0.4),
                       pose="present", stat=dict(label="pro moves", text="4/4"), transition="whip"))
    if r.get("proof"):
        scenes.append(dict(say="Those were my results, and *yours will vary*.", hud="honest",
                           prop=dict(kind="card", title="my results", sub="yours will vary · no promises, just the plan", tags=["honest", "real dashboards"]),
                           pose="arms-crossed", stat=dict(label="promises", text="0"), transition="dots", bg="rays"))
    scenes.append(dict(say="Link in bio. *Lanzo* is free to start.", hud="start",
                       prop=dict(kind="cta", word="START", url="lanzo.io", line="free · link in bio"),
                       pose="thumbs-up", poses=[dict(at="free", pose="wave")], stat=dict(label="price", text="FREE"), transition="dots"))
    sid = f"bvp{r['n']}-{r['id']}"
    return sid, dict(id=sid, draftVoice="am_michael", speed=1.0, presenter="hoodie", tail=1.8,
                     voiceFile=f"voice/{sid}.mp3", scenes=scenes)

import re
md = ["# Beginner vs pro reels (9 routes)\n"]
for r in R:
    sid, s = spec(r)
    json.dump(s, open(f"reels/{sid}.json", "w"), indent=2, ensure_ascii=False)
    text = " ".join(sc["say"] for sc in s["scenes"]).replace("*", "")
    open(f"reels/{sid}.txt", "w").write(text + "\n")
    md.append(f"## {r['n']}. {r['name']} ({len(text.split())} words)\n\n{text}\n")
open(sys.argv[1], "w").write("\n".join(md))
