/**
 * Reels that have a short silent clip in `public/clips`, by Drive id or slug. The clip plays by itself on scroll.
 * Each has an .mp4 (about 6 seconds, H.264, no sound) and a .jpg of its first frame.
 */
export const clipKeys = new Set([
  "1mG9FFFMiP_WIyyjqZxS9zydtYqLBklha", // Credit Limits
  "1qbCDEXAWa31PTdSoD8byrnluZxo6ynzD", // Clean & Classic
  "1dexAe5_d-swPU28QjtjxbqZLq76lzqfp", // 7 powerful men in china
  "1d9dFrA27-dMuIiXunHvcZbokHW5ZOkaz", // Factory
  "1OvGaD1o934b5w0cNMwOjnp40trlx49jS", // Idea
  "10ra6PUEr2mwlzOk8OD665lDw4Q2F1xOY", // Pizza Bar
  "1kq-zODWhyJAV3-QSiokgqpp2JA8ZeK4j", // Grand Cafe
  "1cuBrr0UBWxmXr5e5K5JITbMWFDqEKHNb", // Chiki Wiki
  "1VaVsXneg-uA90_tBHQRua0SRaZZXyuJT", // Trouville
  "1ti6Dfv0sAWWV9I3YSL3WyfQHzHTAUXUk", // Adiba
  "1cBmGXLAVBtElSs8tXUw2Cdi-vlhtpi39", // Storefront Ramp
  "13u3BvKsPyTCYkIZA3dnf6Nzy-1OJqUa5", // ads compiled
  "15qPZVaCGAPT32iPV8UuWy-nkP2FilZqC", // solis product ad
  "1duLvZNpNiYfaDLuhXQKR1CzS9Tq1mQbl", // UGC Meta Ad 9x16 Vela Barrier Drops Skincare
  "10Grh09Tc6ULQ6Jzjhx-yoo75ZM5xd9yz", // dog paw trimmer
  "1oe0KQzPRh6EwzUyb8Me2N1BB7hlB3HIF", // Ten by Ten Zipper Ad 1
  "1nLtOH0jy1e7z_-LNMIWFcgTUzPU4vgjb", // Ten by Ten Zipper Ad 2
  "1lhbkdZOXrsVXcJxx4BDFUM-Rt6SfpUxu", // meridian belt 2
  "1DyhV3QwcTzdeckWGHVFJ3NW-90Cb6zPB", // meridian belt anniversary
  "1D8sYZdy95F15KU0wy_8FJig0CgRSraOO", // brand 04
  "1qPC2gVf1Q2N2sOTzehM_Kgb3d-Zwu8hk", // brand 07
  "1RdaAICjG8l02UYrQGp9dc2H9r3crP6KK", // brand 08
  "1QUrI0r98eVvSlmULnxdxyvdjJTjgEe8r", // brand 09
  "1tDnVz86W1TcB0EjEHQlo0T2NfWOw5lGD", // Farm-to-Pack Ad
  "ai-roja-perfume", // Roja Perfume
  "ai-elva-watches", // Elva Watches
  "1yVcdaNcLY4CNSnNhP-D3r98e03F7ToDP", // Firefighter Story
  "1uSJhULHrDnaRKWIJSU8bm2m9jJi4VslL", // What If I Told You
  "1vQVAAU_HnKxdSig2af29-1u16dXnMQRt", // Stain Remover Sheet
  "1gJdxW_Owo09uOB2S70F7gwpehz_WCo8j", // Acne Hook Ad
  "1SM3XeR484h8bAP_6Tt8KFtJxMB7xrVQ_", // Device Demo
  "1P1oo0jcDuE5w1EkGjM8yS3khE25Ha8Nq", // Body Care Ad
  "11NZAl6eqi_fkAefIN3FWeP0S_zMwT-9D", // Donation Appeal
  "1NnVLqK-nhaTl6NYzQLPweh1Yo0C1nDC-", // Gaza Appeal
  "1Ec0nMGNdItB3tDDlVBXyuqHa5eqTD14C", // Criminology Files: Spy Woman
  "raw-district-by-imtiaz", // Raw District by Imtiaz
  "murshid-fast-food", // Murshid Fast Food
  "alkhair-food-planet", // Alkhair Food Planet
  "abdullah-electronics", // Abdullah Electronics
  "zamzam-store", // Zamzam Departmental Store
  "1swxDgxc5zCG9KirLILNli278Qq9nf6Wa", // Eden Cafe
  "14Czb1_wIpV4U6byzxE-P1jYI7Y2mv-jp", // Yaki Zakana 99
  "1N0YlOnZNhIYqnvtROAWaYjOsIkFMf6WG", // Western Halal Spot
  "1cwvVi3sz9lmizvfy0XAhsL2LJPOWq1Fa", // The Royals Cafe
  "1Y56b-HCw8ovxaFT99KT1us1XNV9du70m", // Chai Green 1
  "1FCo-GUo5nyjEYAlodf3n9NxDTa3AwjiK", // Chai Green 2
  "1knUGWmLjeLIGjOMcov3b-oPBa4YIfjEv", // Meet the Team
  "1syUcOk-IYpR6VspZPloSzw0If-7oPWU2", // Orchard Restaurant
  "1EmRpDtXPeo2vw6LjsV5cg8MEOTH9lJKU", // Burger Drive-Up
  "1IBVCnb-DwSxjHCS_gj1Wyv5ncAGXOrC8", // Burger Brand Film
  "1lZ10cWuMkH8lhUcVyXzsq7iLfxtPBsTt", // Charcoal Grill
  "1WHXO5Db9vWwqYOCLhT6dDyCV-nUhJdUi", // Off the Pan
  "1jfPNLfTsZlHvSVXUin5ct9z2pTzQg1gF", // DSLR Venue Reel
  "1h_0JKGIybBimc6OW2Gj6pW093cQBMa3L", // Porsche
  "1MmigXHjRT5l7BRBpGxK3HXwrsU8HK3WU", // Audi
  "1_8ROurHIeXOYsgqScAbPQtvENQq41BCI", // Toyota Supra
  "before-after-1", // Talking-Head Edit
  "before-after-2", // Consultant Reel
  "before-after-3", // Office Promo
  "1NO-E_dBLFUMlSA3nFPQ_RLMOk-Tdta3q", // construction
  "19CzHpWaw2u4bnUOON4NYejp8EGqkhunn", // sky builder 1
  "1VoHmyjh-OZ9SV-Ub8BOJ4uhDxbHw5Z-h", // sky builder 2
  "1vyAKbfIHn4uccCnSMdnyO2JnTBwzUYDg", // real estate speed ramp
]);

/** Raise this after replacing a clip, so browsers don't keep the old one. */
export const clipVersion = 1;
