---
name: next-round
description: "Plan and make the next video ads from what the last ones did. Use when someone has ad results (an export, a pasted table, a screenshot, a connected ad account or their own words), asks which ads worked, wants the next batch or iterations of winners, or advertises every week."
---

# The next ads, from what the last ones did

1. **Get the results as they are.** A pasted table, the text of an export, a screenshot, or what the person says. If you can read their ad account with another tool, pass those rows in `ads`. Never fill in a figure nobody gave you, and never say how a new ad will do.
2. **Call `plan_next_ads`.** Add what they sell or their web address, and the address of a product photo, so that the product stays the same in every clip. A photo on their device goes up with `add_pictures`. For the same person in every ad, add `person_images` with that person's permission. Planning is free.
3. **Read it with `get_next_ads`** and show the person each ad with its reason, what is too early to tell, and the whole price. To change something, call `plan_next_ads` again with `round` and `change`.
4. **After their yes, call `make_next_ads`** with `max_total_cents` set to the price they agreed to. Leave out ads they do not want with `ads`. Nothing is charged above that, and a clip that fails is not charged.
5. **Hand over each link with its `file_name`.** They upload the clip under that name. Its code comes back in their next export, so the next round knows which ad is which.

For the round after that, call `plan_next_ads` with the new results and `after` set to the last round's id. The product, the person and the rules come along.

To do it every week, call `plan_routine` with `type: "ads"`. It answers with what a month costs at most and the text to save. The routine shows each plan and waits for a yes before anything is made.
