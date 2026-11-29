"""Writes the 9 beginner-vs-pro reel specs (reels/bvp-*.json) and scripts.md."""
import json, sys, pathlib

R = [
 dict(n=1, id="dropshipping", name="Dropshipping", road="shopify-dropshipping", proof="shop",
  rounds=[
   ("the product", "Round one. *The product*. A beginner sells what *they* like. A pro looks for ads that have been running for *weeks*. If an ad keeps running, it's making money.",
    "Sells what they like", "Finds ads running for weeks", "long-running ad = it sells"),
   ("the store", "Round two. *The store*. A beginner builds a store with fifty products. A pro sells *one product*, on one page, with one clear offer.",
    "50 products, no focus", "One product, one page, one offer", "less choice, more sales"),
   ("the price", "Round three. *The price*. A beginner just doubles the cost. A pro charges about *three times* the cost, because ads and refunds eat the middle.",
    "Price = cost x 2", "Price = cost x 3", "ads + refunds eat the middle"),
   ("the ads", "Round four. *The ads*. A beginner puts the whole budget on one ad. A pro tests *five videos* on a small budget and keeps the one that *sells*.",
    "Whole budget, one ad", "5 videos, small budget, keep the winner", "test small, then scale"),
  ]),
 dict(n=2, id="faceless-youtube", name="Faceless YouTube", road="faceless-youtube", proof="yt",
  rounds=[
   ("the idea", "Round one. *The idea*. A beginner makes videos about anything. A pro picks *one topic* and studies the videos that already work in it.",
    "Videos about anything", "One topic, study what already works", "sort the niche by popular"),
   ("the click", "Round two. *The click*. A beginner makes the video, then thinks of a title. A pro writes the *title and thumbnail first*. If nobody clicks, nothing else matters.",
    "Title last", "Title + thumbnail first", "no click, no views"),
   ("the start", "Round three. *The first seconds*. A beginner opens with, hey guys, welcome back. A pro opens with the *payoff*, and keeps that promise fast.",
    "“Hey guys, welcome back”", "Open with the payoff", "keep the promise early"),
   ("the habit", "Round four. *The habit*. A beginner uploads ten videos, then quits. A pro posts on a *schedule* and checks retention after *every* video.",
    "10 videos, then quits", "A schedule + check retention", "YouTube Studio · retention graph"),
  ]),
 dict(n=3, id="print-on-demand", name="Print on demand", road="print-on-demand",
  rounds=[
   ("the design", "Round one. *The design*. A beginner prints a funny quote for everyone. A pro designs for *one group*. Nurses, dog moms, fishermen. It feels made for them.",
    "A funny quote for everyone", "A design for one group", "nurses · dog moms · fishermen"),
   ("the sample", "Round two. *The sample*. A beginner sells a shirt they've never seen. A pro orders a *sample first*, to check the print and the fit.",
    "Never sees the product", "Orders a sample first", "check print + fit"),
   ("the photos", "Round three. *The photos*. A beginner uses a flat white mockup. A pro shows it *being worn*, in the buyer's real life.",
    "Flat white mockup", "Shown being worn, in real life", "lifestyle mockups sell"),
   ("the price", "Round four. *The price*. A beginner adds three dollars on top of the cost. A pro counts *every fee*. Printing, shipping, platform. Then sets the price.",
    "Cost + 3 dollars", "Counts every fee first", "printing + shipping + platform"),
  ]),
 dict(n=4, id="amazon-fba", name="Amazon FBA", road="amazon-fba",
  rounds=[
   ("the product", "Round one. *The product*. A beginner jumps on a hot trend. A pro picks a *boring* product with steady demand, and weak reviews they can *beat*.",
    "Jumps on a hot trend", "Boring product, steady demand", "weak reviews = your chance"),
   ("the numbers", "Round two. *The numbers*. A beginner looks at the selling price. A pro runs Amazon's *revenue calculator* first. Product, shipping, fees, ads.",
    "Looks at the price only", "Runs the revenue calculator", "product + shipping + fees + ads"),
   ("the supplier", "Round three. *The supplier*. A beginner pays the first supplier they find. A pro gets *samples from three* and compares them side by side.",
    "Pays the first supplier", "Samples from 3, compares", "quality before price"),
   ("the listing", "Round four. *The listing*. A beginner shoots photos on the kitchen table. A pro puts the *main benefit* in the first image, because that's what people click.",
    "Kitchen-table photos", "Main benefit in image 1", "the photo sells the click"),
  ]),
 dict(n=5, id="amazon-fbm", name="Amazon FBM", road="amazon-fbm",
  rounds=[
   ("the start", "Round one. *The start*. A beginner orders a thousand units. A pro starts *small*, with stock they can ship from home, and tests.",
    "Orders 1,000 units", "Starts small, ships from home", "test before you stock up"),
   ("the shipping", "Round two. *The shipping*. A beginner ships whenever they have time. A pro sets a handling time they can *always* keep. Amazon tracks late shipments.",
    "Ships when there's time", "A handling time they always keep", "late shipments hurt the account"),
   ("the labels", "Round three. *The labels*. A beginner buys labels at the post office. A pro buys them inside Amazon with *Buy Shipping*, which protects them when a carrier is late.",
    "Labels at the post office", "Amazon Buy Shipping", "protected when the carrier is late"),
   ("the price", "Round four. *The price*. A beginner is the cheapest on the page. A pro builds shipping *into the price* and wins with fast, reliable delivery.",
    "The cheapest on the page", "Shipping in the price, fast delivery", "reliable beats cheap"),
  ]),
 dict(n=6, id="amazon-kdp", name="Amazon KDP", road="amazon-kdp",
  rounds=[
   ("the topic", "Round one. *The topic*. A beginner writes the book *they* want. A pro checks that people are *already buying* similar books, by their best seller rank.",
    "Writes the book they want", "Checks similar books sell", "best seller rank = demand"),
   ("the cover", "Round two. *The cover*. A beginner makes one in five minutes. A pro studies the *top ten covers* in the niche, then makes one that fits and stands out.",
    "A 5-minute cover", "Studies the top 10 covers", "fit in, then stand out"),
   ("the keywords", "Round three. *The keywords*. A beginner leaves the keyword boxes empty. A pro fills *all seven* with phrases buyers really type.",
    "Keyword boxes empty", "All 7 boxes filled", "what buyers really type"),
   ("the launch", "Round four. *The launch*. A beginner hits publish and waits. A pro runs *small Amazon ads* from day one, so Amazon learns who the book is for.",
    "Publishes and waits", "Small ads from day one", "teach Amazon who it's for"),
  ]),
 dict(n=7, id="freelancing", name="Freelancing", road="freelancing",
  rounds=[
   ("the offer", "Round one. *The offer*. A beginner says, I can do everything. A pro sells *one service* with one clear result. I write product pages for Shopify stores.",
    "“I can do everything”", "One service, one result", "“I write product pages for stores”"),
   ("the proof", "Round two. *The proof*. A beginner waits for a client to build a portfolio. A pro makes *three sample projects* before the first client.",
    "Waits for a first client", "3 sample projects first", "proof before clients"),
   ("the pitch", "Round three. *The pitch*. A beginner sends the same copy paste message to everyone. A pro answers the client's *exact problem* in the first line.",
    "Same message to everyone", "Their exact problem, line one", "short and specific"),
   ("the price", "Round four. *The price*. A beginner charges a tiny hourly rate. A pro charges *per project*, with a clear scope, and raises the price as they grow.",
    "A tiny hourly rate", "Per project, clear scope", "raise prices as you grow"),
  ]),
 dict(n=8, id="ugc-creator", name="UGC creator", road="ugc-creator",
  rounds=[
   ("the portfolio", "Round one. *The portfolio*. A beginner waits for a brand to send products. A pro films *three sample ads* with things they already own.",
    "Waits for free products", "3 sample ads with own stuff", "start today, at home"),
   ("the hook", "Round two. *The hook*. A beginner starts with, hi, I'm Sam. A pro opens with the *problem* in the first two seconds.",
    "“Hi, I'm Sam”", "The problem in 2 seconds", "hook first, intro never"),
   ("the pitch", "Round three. *The pitch*. A beginner sends, can I work with you? A pro emails a *video idea* made for that brand's product, plus a portfolio link.",
    "“Can I work with you?”", "A video idea for their product", "+ portfolio link"),
   ("the rates", "Round four. *The rates*. A beginner gives the brand everything for one fee. A pro charges for the video, and *extra* if the brand runs it as an ad.",
    "One fee for everything", "Video fee + ad usage extra", "usage rights are worth money"),
  ]),
 dict(n=9, id="digital-products", name="Digital products with AI", road="digital-products-ai",
  rounds=[
   ("the idea", "Round one. *The idea*. A beginner makes something they think is cool. A pro checks what's *already selling*, then makes it better for one type of buyer.",
    "Something they think is cool", "What's already selling, made better", "one type of buyer"),
   ("the AI", "Round two. *The AI*. A beginner asks AI for the whole product and sells it as it is. A pro uses AI for the *first draft*, then edits and tests it.",
    "AI makes it, sells as is", "AI first draft, then edit + test", "your examples make it worth it"),
   ("the listing", "Round three. *The listing*. A beginner shows one cover image. A pro shows *what's inside*. Every page, every template, in the preview.",
    "One cover image", "Shows what's inside", "every page in the preview"),
   ("the offer", "Round four. *The offer*. A beginner sells one product and stops. A pro makes a *bundle* of related products, so one buyer can get more.",
    "One product, then stops", "A bundle of related products", "one buyer, more value"),
  ]),
]

NUM = ["one", "two", "three", "four"]
POSES = [("shrug", "point-up"), ("thinking", "point"), ("arms-crossed", "explain"), ("shrug", "thumbs-up")]

def proof_scenes(kind, name):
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
    if r.get("proof"):
        scenes += proof_scenes(r["proof"], r["name"])
        if r["proof"] == "yt":
            # copy the box the r05v2 reel uses for views
            v = json.load(open("reels/r05v2-faceless-youtube-results.json"))
            scenes[0]["prop"]["box"] = v["scenes"][0]["prop"]["box"]
    else:
        scenes.append(dict(say=f"*Beginner* versus *pro*. {r['name']}.",
                           hud="beginner vs pro", prop=dict(kind="vstitle", route=r["name"], sub="4 rounds"),
                           pose="arms-crossed", poses=[dict(at="pro", pose="point-up")], stat=dict(label="rounds", text="4")))
    for i, (hud, say, beg, pro, tip) in enumerate(r["rounds"]):
        a, b = POSES[i]
        scenes.append(dict(say=say, hud=f"round {i+1}",
                           prop=dict(kind="bvp", round=f"round {i+1} · {hud}", beginner=beg, pro=pro, tip=tip, proAt="pro"),
                           pose=a, poses=[dict(at="pro", pose=b)], stat=dict(label="score", text=f"PRO {i+1}–0"),
                           transition="whip" if i % 2 else "dots"))
    scenes.append(dict(say="The pro isn't smarter. They just *know the steps*.", hud="the difference",
                       prop=dict(kind="checklist", title="the-steps.md", rows=["Know what to do", "Do it in order", "Skip the guessing"], badge="plan"),
                       pose="thinking", poses=[dict(at="know", pose="present")], stat=dict(label="secret", text="STEPS"), transition="dots"))
    scenes.append(dict(say=(f"Every one of these is a step in Lanzo's *{r['name']}* route. In order." if r["n"] == 1 else f"All of it is inside Lanzo's *{r['name']}* route."), hud="the route",
                       prop=dict(kind="phone", image=f"assets/app/hiw/road-{r['road']}.png", tag="MAP", scroll=0.4),
                       pose="present", stat=dict(label="pro moves", text="4/4"), transition="whip"))
    if r.get("proof"):
        scenes.append(dict(say="Those were my results. *Yours will vary*.", hud="honest",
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
