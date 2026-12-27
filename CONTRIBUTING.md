# Sharing a recipe

The easy way is to tell us about it and let us write it up. If you'd rather make the page yourself, you can do that too.

## Before you start

- **A good recipe can come from anywhere.** If it came from someone special, say who, so we can mention them on the page.
- **It'll be public.** Anyone can read and use whatever you send.
- **The site only shows your first name.**

## The easy way

Email it to [more@recipeswelike.com](mailto:more@recipeswelike.com). Tell us what it is, how to make it, and your first name. Rough notes are fine. So is a photo of a recipe card, or a link if it's from a website.

We'll write it up and put it on the site. If we have a question, we'll write back.

## The long way, through Mordor

*For certified and aspiring nerds.*

This is how to make the page yourself. You'll need a free GitHub account, and anyone can see your username. You can go by eagle and let AI do the work, or go on foot and do it by hand.

### By eagle

AI can make the page and send it in for you, and it's good at it. Open an AI coding tool, like Claude Code or Codex, and give it your recipe: a photo of the card, a link, or your notes. Then tell it something like this:

> Add this recipe to https://github.com/recipeswelike/recipeswelike.com. Follow AGENTS.md, and show me a preview before you send it in.

It'll ask you to sign in to GitHub. If you get stuck, ask it for help.

Check its work before you say yes. As Gandalf put it, "A palantír is a dangerous tool, Saruman." AI sometimes makes things up, so compare every amount, time, and step with the original.

### On foot

One does not simply walk into Git. This takes some setup. It assumes you know (or can learn) your way around Git and a terminal, and you'll need to install Hugo, the program that builds the site. If that's not you, take the eagle or the easy way. Your recipe ends up on the site just the same.

1. Fork this repository on GitHub to get your own copy. Your own. Your precious. Then clone it:

   ```bash
   git clone https://github.com/YOUR-USERNAME/recipeswelike.com.git
   cd recipeswelike.com
   ```

2. [Install Hugo](#installing-hugo), if you don't have it.
3. Make a branch:

   ```bash
   git switch -c fluffy-pancakes
   ```

4. In VS Code or any text editor, make a new file at `content/recipes/fluffy-pancakes/index.md`, using a short lowercase name with hyphens for the folder. Paste in [the example](#an-example) and change it to your recipe. Write the steps in your own words.
5. Don't be hasty. Start the preview and open http://localhost:1313/ in your browser. The page updates each time you save. Press Ctrl+C to stop it.

   ```bash
   hugo server -D
   ```

6. When it looks right, delete the `draft: true` line. Drafts don't show up on the real site.
7. Commit it and push it to your fork. Commits include your email address, so if you'd like to hide yours, [set up GitHub's private one](https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-email-preferences/setting-your-commit-email-address) first.

   ```bash
   git add content/recipes/fluffy-pancakes
   git commit -m "Add fluffy pancakes"
   git push -u origin fluffy-pancakes
   ```

8. Go to your fork on GitHub, choose **Compare & pull request**, and follow the steps.

That sends it to the council (us) to be looked over, and it goes on the site once it's accepted. And that's there and back again.

### An example

Lines that start with `#` are switched off, and the notes say when to turn them on.

```markdown
---
title: "Fluffy Pancakes"
description: "Quick, fluffy pancakes for a slow morning."
shared_by: "Chris"
added: 2026-12-23
types: ["Breakfast"]
cuisines: ["American"]
cost: 1
# Is it healthy? Delete the # from the next line.
#healthy: true
# Is it for a holiday? Delete the # from the next line.
#holiday: true
time:
  prep: 10
  cook: 10
  total: 20
  # Does it need a long chill? Delete the # from the next line.
  #chill: "overnight"
servings: 4
# Have a picture, like a handwritten card? Delete the # from the next two lines.
#image: "card.jpg"
#caption: "Original recipe card"
draft: true
---

## Ingredients

- 1 1/2 cups flour
- 1 tablespoon baking powder
- 1 1/4 cups milk
- 1 egg

## Instructions

1. **Mix the batter:** Whisk everything together until it's just combined. A few lumps are fine.
2. **Cook:** Pour 1/4 cup at a time onto a hot, buttered skillet. Flip when the tops bubble, and cook until golden.

## Notes

- Freeze leftovers and reheat them in the toaster.
```

### The details at the top

| Field | What to put |
|---|---|
| `title` | The recipe's name. Put a person's name in it, like "Grandma's Chili", only if they came up with the recipe, there's a good story about them and it, or it's a common dish that someone else might share too, like baked beans. Otherwise, put them on the `from` line. |
| `description` | A sentence that makes someone want to cook it. |
| `shared_by` | Your first name. |
| `from` | Optional. Who the recipe came from, usually just a first name. It only shows on the page if it isn't the same as `shared_by`. |
| `added` | Today's date, like `2026-12-23`. The three newest recipes are listed on the home page. To put several from the same day in order, add a 24-hour time, like `2026-12-23 18:30`. |
| `types` | The part it plays in a meal. If people graze on it before or without a meal, it's Snacks & Appetizers. Use two only if you really serve it both ways. |
| `cuisines` | Any that apply, or `[]` for none. |
| `cost` | Rough cost per serving: `1` cheap, `2` moderate, `3` expensive. |
| `healthy` | `true` if it's mostly vegetables, beans, seafood, or lean meat, and light on butter, cream, cheese, bacon, and sugar. Otherwise leave it out. Don't count a marinade or glaze that mostly drips off or gets thrown out. |
| `holiday` | `true` if you connect it with a holiday. Otherwise leave it out. |
| `time` | Minutes. A total of 45 or less is listed as Quick. |
| `time.chill` | Only for a long chill, such as `"overnight"`. It keeps the recipe off the Quick list. |
| `servings` | How many it serves, or how much it makes. |
| `image`, `caption` | Optional picture shown below the recipe, such as a handwritten card. Put the file in the recipe's folder. For more than one, like the front and back of a card, use `["card-front.jpg", "card-back.jpg"]`. If there are two separate cards, [Karen's Zucchini Bread](content/recipes/karens-zucchini-bread/index.md) shows how to give each its own caption. Don't copy photos from other websites. |

The allowed types and cuisines are in [data/tags.yml](data/tags.yml). Add new ones there first.

**If the picture has writing on it,** type out what it says in a plain text file with the same name, such as `card.txt` for `card.jpg`. That puts a "Read the card" link under the picture, for anyone who can't see it or can't make out the handwriting. Copy it line by line, with the spelling just as it is. Put `[?]` after anything you're not sure of.

**You shall not pass!** The site won't build if a type or cuisine doesn't match that list exactly, or if `types`, `shared_by`, `added`, or `cost` is missing. It also stops if there's a picture in the recipe's folder that isn't on the `image` line, or a text file with no picture to match. The message says which recipe to fix. There's no spell check for the rest, so read it over before you send it.

### The recipe

- Use `## Ingredients`, `## Instructions`, and, if you like, `## Notes`.
- Spell `Ingredients` exactly that way. The printed card uses that heading to add the checkboxes.
- Use a bulleted list for ingredients and a numbered list for steps.
- If a recipe has several parts, split up the ingredients with headings like `### Sauce`.

### Installing Hugo

The version this site is known to work with is in `.hugo-version`. On Debian or Ubuntu, install it with:

```bash
./install-hugo.sh
```

It checks the download, then asks for your `sudo` password to install it. Speak, friend, and enter.

On a Mac, Windows, or another Linux, follow [Hugo's own instructions](https://gohugo.io/installation/).

To upgrade the version the site uses, run `./install-hugo.sh --check`, put the new version number in `.hugo-version`, run `./install-hugo.sh`, and preview the site.
