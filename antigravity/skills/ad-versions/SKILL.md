---
name: ad-versions
description: "Make many versions of a video ad or product shot at once to test against each other: other openings, settings, people, shapes or products. Use when someone wants ad variants, A/B tests, creatives for every product in a catalogue, or fresh ads every week."
---

# Many versions to test

1. **Change one thing at a time.** An opening, a setting, a person or a shape. If two things change, the result does not say which one worked.
2. **Start from the real product.** Pass its photo as `image` in every item, or let the person add one through `add_pictures`. A product described in words comes out different each time.
3. **Ask the price first.** Call `create_batch` with `estimate_only: true`, tell the person the total, and start it once they agree. Give each item a `custom_id` that says what is different, for example `opening-question` or `kitchen-9x16`.
4. **Read it with `get_batch`.** It waits for the next finished clip by itself. A clip that fails is not charged.
5. **Hand over a table**: the version, what is different, the link. Save the files next to the campaign if you work in a repository.

Pictures first is cheaper: make the opening frame of each version with `generate_image`, let the person choose, and film only those.

For one longer ad with the same person in every scene, use `make_finished_video`, or `create_storyboard` and then `create_batch` when they want to direct each scene.

To repeat it every week, call `plan_routine` first. It answers with what a month costs, what pays for it and the text to save as the routine.
