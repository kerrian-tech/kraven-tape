//  "Phoenix"  "Crow"  "Raven", <strong>.*</strong>
//  "PT Push Plate"  "Indexed Extension Tubes"  "Talon Mount"  "O-Zone"  "Index Checker"  "Tension Line"
//
const PRODUCTS = [
    {
        slug: "phoenix",
        aliases: ["the-phoenix"],
        name: "Phoenix",
        basePrice: 35,
        inStock: true,
        seoDescription: "Phoenix is a food-safe silicone T-tape retainer designed to help keep tape adhesive dry, support overnight wear, and work with O-Zone interface options.",
        shortDescription: "A custom silicone T-tape retainer designed to hold tension securely and support optional tension setups.",        
        description: `

        <div class="product-quick-guide">
            <div class="guide-item">
                <strong>Main Use</strong>
                <span>T-tape retainer / overnight adhesive protection</span>
            </div>

            <div class="guide-item">
                <strong>Air Options</strong>
                <span>Washer Stack or O-Zone fitment</span>
            </div>

            <div class="guide-item">
                <strong>Advanced Modes</strong>
                <span>O-Zone + Spiral Flame Spacer + Push Plate</span>
            </div>

            <div class="guide-item">
                <strong>Best Starting Setup</strong>
                <span>Phoenix + SS Washer Stack — Start Here</span>
            </div>
        </div>

        <p><strong>Overview</strong></p>

        <p>The Phoenix is a food-safe silicone T-tape retainer designed to help keep tape adhesive dry from urine drips while maintaining a comfortable and lightly extended state. Because there is no need for absorbent material, the glans can remain naturally moist, even during overnight wear.</p>

        <p>Handy for use during sleep or between active tension sessions, the Phoenix helps protect tape adhesion while allowing a relaxed, controlled state between periods of active restoration.</p>

        <details class="product-details-dropdown">
            <summary>Compatibility and Extra Details</summary>

            <div class="product-details-inner">
                <p><strong>Retainer Use</strong></p>

                <p>Use the provided rubber bands to wrap twice around the fastening area of the T-tape. Slide the Phoenix up or down the T-tape to adjust length, then wrap the band one additional time around the tube to secure the position. (Without washers or O-Zone)</p>

                <p>The Phoenix can also be used as a light retainer during manual restoration sessions without T-tape. When paired with a soft finger gel sleeve and an MM6-style grip, the funnel geometry helps maintain gentle outward tension while the wide cone surface prevents inward rolling. Some users find this provides a more stable alternative to O-rings between manual sessions.</p>

                <p>Before sleeping, test erection to ensure the device is not too restrictive. Adjust the extended length accordingly for comfort and safety. Lower CI-levels may not have enough available skin length to wear the device safely overnight. Tip: get erect first then put the retainer on.</p>

                <p><strong>Inflation Compatibility</strong></p>

                <p>The Phoenix can also function as a modular air utility device. It may be used on its own as a retainer or paired with the Washer Stack or O-Zone fitment for air inflation.</p>

                <ul>
                    <li>Direct air inflation</li>
                    <li>Indirect balloon inflation</li>
                    <li>Pulsed direct air inflation</li>
                </ul>

                <p>The Washer Stack can be used alone or placed on top of the O-Zone for incremental weight preference. It's recommended to start with the Washer Stack to test the waters of T-tape inflation before investing in the more premium setups.</p>

                    <p><span class="underline">Egg Plugs:</span> These are for sealing the air between the O-Zone and silicone tube. It also helps keep the Washer Stack in place. To employ, once the O-Zone or Washer Stack is in place, use the provided wooden push stick to press the Egg Plug into position inside the silicone tube.</p>

                <p><strong>Extension Compatibility (Dual Tension)</strong></p>

                <p>Use the O-Zone with the Spiral Flame Spacer and Push Plate for dual tension mode. The system includes set screws and a Spiral Flame Spacer that elevates the O-Zone chamber for expanded tension configurations.</p>

                <p>Dual-tension-inflation methods are not recommended with this configuration. Devices such as the Raven or Crow are better suited for that specific setup. More clearly, the Phoenix is capable of air inflation, but not with an extended push plate at the same time.</p>

                <p><strong>Twist Compatibility</strong></p>

                <p><span class="underline">Spiral Flame Spacer:</span> Creates clearance for the set screws and enables optional rotational tension to be applied to the skin. This is an advanced restoration method typically suited for higher CI levels. Each O-Zone includes a Spiral Flame Spacer.</p>

                <p>To apply twist tension, use the O-Zone with the push plate and gently rotate the O-Zone then tighten the set screws. A silicone finger protector sleeve can help increase grip and allow greater rotational control.</p>

                <p>The Spiral Flame Spacer is also useful for dual-tension setups, allowing earlier access to the push plate's pee-through function compared to other Kraven setups.</p>
                
                <p><strong>Drainage Tip</strong></p>

                <p>To empty small urine drips quickly, gentle movement such as mini-trampoline motion or invisible jump rope exercises can help encourage drainage.</p>

                <p>For safety, avoid bouncing movements while wearing weights greater than 4 ounces.</p>

                <p><strong>Summary</strong></p>

                <p>The Phoenix serves as a practical daily companion for T-tape retaining, helping protect tape adhesion while remaining comfortable for extended wear. Its modular compatibility with the O-Zone system also allows expanded tension configurations for users exploring more advanced restoration methods with T-tape.</p>
            </div>
        </details>
                    
        `,
        note: "Enter your measurement and select your options before adding to cart.",
        images: [
            "../images/birds/phoenix.webp",
            "../images/birds/phoinner.webp",
            "../images/birds/phokit.webp"
        ],
        video: {
            src: "../images/Dair.mp4",
            poster: "../images/smallrav.jpg",
            type: "video/mp4"
        },
        measurement: {
            enabled: true,
            label: "Flaccid Glans Width",
            placeholder: "Inches: 1.25",
            help: "Use Inches only. Vernier calipers can help measure.",
            ranges: [
                { max: 1.5, price: 0 },
                { max: 15, price: 0 },
                { max: 20, price: 0 },
                { max: 25, price: 0 }
            ]
        },
        deviceOptions: [
            { value: "silicone-retainer", label: "Silicone Retainer Only", price: 0 },
            { value: "ss-washers", label: "SS Washer Stack (air)", price: 10 },
            { value: "delrin-ozone", label: "Delrin Plastic O-Zone (air + dual)", price: 30 },
            { value: "ss-ozone", label: "Stainless O-Zone (air + dual)", price: 40 }
        ],
        bandColors: [
        	{ value: "red", label: "Red", price: 0 },
            { value: "tan", label: "Tan", price: 0 },
            { value: "black", label: "Latex Free (Black)", price: 0 }
        ],
        weightOptions: [],
        sizeOptions: [],
        colorOptions: [
            { value: "red", label: "Fiery Red", price: 0 },
            //{ value: "blue", label: "Ocean Blue", price: 0 },
            //{ value: "green", label: "Camo Green", price: 0 },
            { value: "tie-dye", label: "Tie Dye as seen in photo", price: 0 }
        ]
    },

    {
        slug: "crow",
        name: "Crow",
        aliases: [],
        basePrice: 75,
        inStock: false,
        seoDescription: "",
        shortDescription: "",
        description: `

        <div class="product-quick-guide">
            <div class="guide-item">
                <strong>Main Use</strong>
                <span>Compact T-tape radial extension device with a more packer-like wearing experience</span>
            </div>

            <div class="guide-item">
                <strong>Material Options</strong>
                <span>Delrin (lightweight) or Stainless 304 (weighted)</span>
            </div>

            <div class="guide-item">
                <strong>Air Options</strong>
                <span>Direct air, indirect condom balloon inflation, optional Push Plate pairing, Pulse Direct Air option</span>
            </div>

            <div class="guide-item">
                <strong>Advanced Modes</strong>
                <span>Biaxial Expansion (Radial Inflation + Axial Extension)</span>
            </div>
        </div>

        <p><strong>Overview</strong></p>

        <p>The Crow is a compact dome-style T-tape device designed for radial extension and air inflation restoration methods. Its shorter profile makes it more compact than the Raven, allowing comfortable wear while sitting or moving throughout the day.</p>

        <p>Two material options are available. Delrin provides an extremely lightweight option ideal for light T-tape packing or extended daily wear without downward pull from gravity. Stainless 304 offers a slightly heavier configuration that can be paired with a badge reel for optional weight and controlled sway.</p>

        <p>The Crow features a full concave seat that rests comfortably over the glans while supporting multiple tension methods including inflation and radial extension through push plate configurations.</p>

        <details class="product-details-dropdown">
            <summary>Compatibility and Extra Details</summary>

            <div class="product-details-inner">

                <p><strong>Basic Setup</strong></p>

                <p>Place the dome over the glans and pull the T-tape upward over the device. Seat the O-ring into the larger groove, then stretch the gel compression sleeve over the O-ring to secure the tape in place.</p>

                <p>This method creates a reliable air seal while allowing the tape to remain protected and tensioned. Oil or lotion can be applied onto the condom balloon at the concave dome to help improve comfort from friction without contacting the tape adhesive.</p>

                <p>Condom balloons can often last up to a month when handled gently. Avoid bumping the device or setting it onto hard surfaces. Condom balloons are generally preferred for T-tape inflation, though light direct air inflation may also be used.</p>

                <p><strong>Material Characteristics</strong></p>

                <p><span class="underline">Delrin:</span> Very lightweight and well suited for light packing tension or situations where gravity pull should be minimized, such as extended sitting.</p>

                <p><span class="underline">Stainless 304:</span> Adds moderate device weight and can be paired with a badge reel for additional downward tension and sway control.</p>

                <p><strong>Inflation Compatibility</strong></p>

                <p>The Crow supports various inflation methods while remaining ultra compact and compatible with radial extension configurations.</p>

                <ul>
                    <li>Direct air inflation</li>
                    <li>Indirect condom balloon inflation</li>
                    <li>Pulsed air inflation</li>
                    <li>Inflation paired with radial extension</li>
                </ul>

                <p>For balloon inflation, place the condom over the device and wrap a latex-free rubber band three times around the smaller groove. Next place the O-ring in the same groove to secure the seal. Use the pocket pump to remove air from the condom before installing the device.</p>

                <p><strong>Push Plate Compatibility</strong></p>

                <p>The Crow can be used with the Push Plate for radial extension or dual tension setups. The Delrin option provides an extremely lightweight packer-like experience when used with T-tape.</p>

                <p>The Push Plate and Index Extension Rods are sold separately.</p>

                <p><strong>Talon Mount Compatibility</strong></p>

                <p>The Crow can be paired with the Talon Mount to allow easier valve removal during inflation sessions. The Crow does not use a silicone gripper — the T-tape itself holds the skin securely even while inflated.</p>

                <p><strong>Weight Safety</strong></p>

                <p>Weighted setups should not be worn during sleep. If using a weight attachment, remove the weight before overnight wear. Do not bounce or jump while wearing a weight.</p>

                <p>The device itself can be easily removed and reinstalled when transitioning between tension methods.</p>

                <p><strong>Summary</strong></p>

                <p>The Crow device provides a compact, modular restoration system for T-tape restorers exploring radial extension and air tension methods. With material options, inflation capability, push plate compatibility, and optional weight configurations, the Crow supports both simple daily setups and more advanced restoration methods.</p>

            </div>
        </details>
                    
        `,
        note: "Enter your measurement and select your options before adding to cart.",
        images: [
            "../images/products/washer-1.jpg",
            "../images/products/washer-2.jpg"
        ],
        video: null,
        measurement: {
            enabled: true,
            label: "T-Tape Length",
            placeholder: "Inches: 5.25",
            help: "See last image. Use Inches only.",
            ranges: [
                { max: 1.5, price: 1 },
                { max: 15, price: 3 },
                { max: 20, price: 6 },
                { max: 25, price: 9 }
            ]
        },
        deviceOptions: [
            { value: "delrin", label: "Delrin Plastic", price: 0 },
            { value: "stainless", label: "Stainless 304", price: 15 },
            { value: "stainless-25", label: "Stainless 304 0.25 inch longer", price: 20 }
        ],
        bandColors: [],
        weightOptions: [],
        sizeOptions: [],
        colorOptions: []
    },

    {
        slug: "raven",
        aliases: ["forged-air"],
        name: "Raven",
        basePrice: 85,
        inStock: true,
        seoDescription: "",
        shortDescription: "",
        description: `

        <div class="product-quick-guide">
            <div class="guide-item">
                <strong>Main Use</strong>
                <span>Hybrid T-Tape biaxial expansion device with gripper mode dome sizing options</span>
            </div>

            <div class="guide-item">
                <strong>Material Options</strong>
                <span>Delrin (lightweight) or Stainless 304 (weighted)</span>
            </div>

            <div class="guide-item">
                <strong>Air Options</strong>
                <span>Direct air, indirect condom balloon inflation, optional push plate pairing, pulse direct air option</span>
            </div>

            <div class="guide-item">
                <strong>Advanced Modes</strong>
                <span>Biaxial Expansion (radial inflation + axial extension)</span>
            </div>
        </div>

        <p><strong>Overview</strong></p>

        <p>The Raven is a modular T-tape air foreskin restoration device designed for radial inflation and axial extension restoration methods. Within the Kraven Tape device line, restorers typically begin with the Phoenix retainer system, which provides a soft and simple entry point. The Raven expands on that foundation by adding modular dome compatibility and advanced tension configurations.</p>

        <p>The Raven supports both radial inflation and axial extension methods. When used together, these forces create what is known as <strong>biaxial expansion</strong>, applying expansion in two directions simultaneously.</p>

        <p>Compared to the Crow, the Raven features a taller profile and a tugger dome system that allows custom sizing based on the gripper used. The Crow remains the more compact option for restorers who prefer a lower-profile device for daily wear. This modular design allows pairing the Raven with silicone grippers from a variety of manufacturers. Any device that uses a removable silicone gripper can typically be adapted, making the Raven a highly flexible platform for experimenting with different gripper styles and dome sizes. The optional inner gel grip provides increased comfort from clamp pressure.</p>

        <p>The tugger dome placement sits higher on the device, which allows compatibility with silicone grippers. Because of this taller configuration, restorers at lower CI levels may find the Raven slightly more difficult to install when using the gripper mode. For T-tape mode lower CI-levels shouldn't have any issues putting on the device.</p>

        <p>Two material options are available. Delrin provides an extremely lightweight option ideal for light T-tape packing or extended daily wear with reduced downward pull from gravity. The stainless 304 option offers a weighted configuration that can be paired with a badge reel for optional weight and controlled sway.</p>

        <details class="product-details-dropdown">
            <summary>Compatibility and Extra Details</summary>

            <div class="product-details-inner">

                <p><strong>Basic Setup</strong></p>

                <p>Place the dome over the glans and pull the T-tape upward over the device. Seat the O-ring into the larger groove, then stretch the gel compression sleeve over the O-ring to secure the tape in place.</p>

                <p>This method creates a reliable air seal while allowing the tape to remain protected and tensioned. Oil or lotion can be applied onto the condom balloon at the concave dome to help improve comfort from friction without contacting the tape adhesive.</p>

                <p>Condom balloons can often last up to a month when handled gently. Avoid bumping the device or setting it onto hard surfaces. Condom balloons are generally preferred for T-tape inflation, though light direct air inflation may also be used.</p>

                <p><strong>Material Characteristics</strong></p>

                <p><span class="underline">Delrin:</span> Very lightweight and well suited for light packing tension or situations where gravity pull should be minimized, such as extended sitting.</p>

                <p><span class="underline">Stainless 304:</span> Adds moderate device weight and can be paired with a badge reel for additional downward tension and sway control.</p>

                <p><strong>Inflation Compatibility</strong></p>

                <p>The Raven supports various radial inflation methods while remaining compatible with axial extension configurations.</p>

                <ul>
                    <li>Direct air inflation</li>
                    <li>Indirect condom balloon inflation</li>
                    <li>Pulsed air inflation</li>
                    <li>Biaxial expansion (inflation combined with axial extension)</li>
                    <li>Gripper inflation with inner gel grip (without tape)</li>
                    <li>T-tape inflation</li>
                </ul>

                <p>For balloon inflation, place the condom over the device and wrap a latex-free rubber band three times around the smaller groove. Next place the O-ring in the same groove to secure the seal. Use the pocket pump to remove air from the condom before installing the device.</p>

                <p><strong>Push Plate Compatibility</strong></p>

                <p>The Raven can be used with the Push Plate for axial extension. The Push Plate also enables pee-through functionality during use.</p>

                <p>The Push Plate and Index Extension Tubes are sold separately.</p>

                <p><strong>Talon Mount Compatibility</strong></p>

                <p>The Raven is especially well suited for use with the Talon Mount. Each Raven includes a Talon Ring, which is a washer secured by an O-ring and a Schrader valve hex nut. The Talon Mount is a separate accessory that allows easier valve removal during inflation sessions (gives extra torque if stuck on or slipery fingers).</p>

                <p><strong>Weight Safety</strong></p>

                <p>Weighted setups should not be worn during sleep. If using a weight attachment, remove the weight before overnight wear. Do not bounce or jump while wearing a weight.</p>

                <p>The device itself can be easily removed and reinstalled when transitioning between tension methods.</p>

                <p><strong>Summary</strong></p>

                <p>The Raven device provides a hybrid restoration system for restorers who want T-tape options and gripper-style alternatives in one device. With support for multiple radial inflation methods, axial extension, push plate setups, and Talon Mount integration, the Raven offers an adaptable platform for both beginner and advanced restoration methods.</p>

            </div>
        </details>
                    
        `,
        note: "Enter your measurement and select your options before adding to cart.",
        images: [
            "../images/birds/raven-t.webp",
            "../images/birds/rav-tal.webp",
            "../images/birds/rav-cave.webp",
            "../images/birds/rav-parts.webp"
        ],
        video: null,
        measurement: {
            enabled: true,
            label: "Device inner dome width to match. This diameter should also fit around your T-tape.",
            placeholder: "1.25",
            help: "See last image. Use Inches only. Vernier calipers can help measure.",
            ranges: [
                { max: 1.5, price: 1 },
                { max: 15, price: 3 },
                { max: 20, price: 6 },
                { max: 25, price: 9 }
            ]
        },
        deviceOptions: [
            { value: "delrin", label: "Delrin Plastic", price: 0 },
            { value: "stainless", label: "Stainless 304", price: 15 },
            { value: "stainless-25", label: "Stainless 304 0.25 inch longer", price: 20 }
        ],
        bandColors: [],
        weightOptions: [],
        sizeOptions: [],
        colorOptions: []
    },

    {
        slug: "flow-plate",
        name: "Apex Flow Plate",
        basePrice: 40,
        inStock: false,
        seoDescription: "",
        shortDescription: "",
        description: `
<div class="product-quick-guide">

    <div class="guide-item">
        <strong>Main Use</strong>
        <span>Flow-through push plate that allows pee-through operation while supporting extension setups</span>
    </div>

    <div class="guide-item">
        <strong>Material Options</strong>
        <span>Available in stainless steel or lightweight Delrin</span>
    </div>

    <div class="guide-item">
        <strong>Quick Tube Swap</strong>
        <span>Set screw can be adjusted for friction fit to swap tubes without replacing the balloon</span>
    </div>

    <div class="guide-item">
        <strong>Flow Port</strong>
        <span>Centered opening allows liquid to pass through the plate</span>
    </div>

</div>

<p><strong>Overview</strong></p>

<p>The Apex Flow Plate forms the apex contact surface of the extension system, where controlled pressure meets the glans. It's a push plate designed for extension-based setups while allowing pee-through functionality. A centered flow port allows liquid to pass through the plate, making it possible to urinate without disassembling the device.</p>

<p>The plate connects directly to the Index Extension Tube system using a single set screw. This simple mounting method keeps the design compact while still allowing secure positioning during use.</p>

<p><strong>Comfort Design</strong></p>

<p>The Apex Flow Plate uses a deeper push plate profile that helps stabilize the extension system. When used with T-tape, the tape fastening area lengthens the skin grip zone, allowing deeper plates to be used even at lower CI levels. This allows many users, including beginners, to comfortably utilize the deeper contact surface while maintaining a stable fit.</p>

<p><strong>Material Options</strong></p>

<p>The Apex Flow Plate is available in two materials. Stainless steel offers maximum durability and a slightly heavier feel for users who prefer a more solid component. Delrin provides a lightweight alternative with excellent strength and lower moisture absorption compared to nylon.</p>

<p><strong>Tube Adjustment</strong></p>

<p>The set screw can be adjusted to create a light friction fit with the extension tube. This allows tubes to be swapped without needing to remove or replace the condom balloon, making it easier to change extension lengths during setup.</p>

<p><strong>Setup Tip</strong></p>

<p>Applying a small amount of Teflon tape to the set screw threads can help prevent the screw from loosening during use while still allowing smooth adjustments when needed.</p>

<p><strong>System Compatibility</strong></p>

<p>The Apex Flow Plate is designed to work with the Index Extension Tube system and integrates naturally with Kraven devices that use push plates for axial extension.</p>
`,
        note: "Select your options before adding to cart.",
        images: [
            "../images/accessories/pushplate.webp",
            "../images/accessories/pusher.webp"
        ],
        video: null,
        measurement: {
            enabled: true,
            label: "Glans Width.",
            placeholder: "1.25",
            help: "Use Inches only. Vernier calipers can help measure.",
            ranges: [
                { max: 1.5, price: 1 },
                { max: 15, price: 3 },
                { max: 20, price: 6 },
                { max: 25, price: 9 }
            ]
        },
        deviceOptions: [
            { value: "delrin", label: "Delrin Plastic", price: 0 },
            { value: "stainless", label: "Stainless 304", price: 15 }
        ],
        bandColors: [],
        weightOptions: [],
        sizeOptions: [],
        colorOptions: []
    },

    {
        slug: "index-tubes",
        name: "Apex Index Tubes",
        basePrice: 8,
        inStock: false,
        seoDescription: "",
        shortDescription: "",
        description: `
<div class="product-quick-guide">

    <div class="guide-item">
        <strong>Main Use</strong>
        <span>Axial extension tubes for adjustable push plate length</span>
    </div>

    <div class="guide-item">
        <strong>Material</strong>
        <span>Machined from durable 304 stainless steel</span>
    </div>

    <div class="guide-item">
        <strong>Length Options</strong>
        <span>Available up to 7 inches (longer lengths available upon request)</span>
    </div>

    <div class="guide-item">
        <strong>Indexed System</strong>
        <span>Each tube provides four 1/8" indexed length positions</span>
    </div>

</div>

<p><strong>Overview</strong></p>

<p>The Index Extension Tubes provide adjustable axial length for push plate extension setups. Each tube acts as a structural spacer between the device and the push plate, allowing controlled extension while maintaining a smooth internal passage.</p>

<p>The tubes are machined from 304 stainless steel for durability and corrosion resistance. One end of each tube is faced flat while the opposite end is chamfered. The chamfered end is designed to insert into the push plate for proper alignment. (Remove the tape from the chamfered end before installation.)</p>

<p><strong>Indexed Length System</strong></p>

<p>Each tube represents four 1/8 inch incremental lengths. By using the T-tape fastening area's O-ring line as a visual reference, users can adjust extension length in 1/16 inch or 1/8 inch indexed increments. This indexing method allows precise length control while reducing the number of tubes or packing devices required.</p>

<p><strong>Indexed Repeatability</strong></p>

<p>The Index Extension Tube system allows extension length to be adjusted quickly while remaining highly repeatable. The valve uses 5/16-32 threads (not NPT tapered threads), making it quick and easy to push in and thread on or off during setup changes.</p>

<p>Because the T-tape grips the same area of skin, the extended length stays consistent from session to session. If removal feels too aggressive, reducing the setup by one index increment on the T-tape fastening area provides a simple way to fine-tune the fit.</p>

<p><strong>Flow Advantage</strong></p>

<p>Because the tubes are smooth-bore and do not use internal threading, they provide less resistance to liquid flow. The internal diameter is approximately 1/4 inch, which also offers a larger flow path compared to typical 1/4 threaded openings.</p>

<p><strong>Machining Note</strong></p>

<p>These tubes are cut on a lathe rather than with a pipe cutter to ensure square ends and consistent alignment with push plate components.</p>

<p><strong>System Compatibility</strong></p>

<p>The Index Extension Tubes integrate with the Apex Flow Plate paired with other Kraven axial extension setups. Use with the Phonix, Raven, or Crow.</p>
`,
        note: "Select your options before adding to cart.",
        images: [
            "../images/accessories/tube.webp"
        ],
        video: null,
        measurement: {
            enabled: false,
            label: "",
            placeholder: "",
            help: "",
            ranges: []
        },
        deviceOptions: [],
        bandColors: [],
        weightOptions: [],
        sizeOptions: [
            { value: "2.5and3", label: "2.5 & 3 inch", price: 0 },
            { value: "3.5and4", label: "3.5 & 4 inch", price: 0 },
            { value: "4.5and5", label: "4.5 & 5 inch", price: 0 },
            { value: "5.5and6", label: "5.5 & 6 inch", price: 0 },
            { value: "6.5and7", label: "6.5 & 7 inch", price: 0 },
            { value: "7.5and8", label: "7.5 & 8 inch", price: 0 }
        ],
        colorOptions: []
    },

    {
        slug: "tension-line",
        name: "Tension Line",
        basePrice: 12,
        inStock: false,
        seoDescription: "Tension Line for general foreskin restoration. Ultra-thin 2.5 mm cord with taut-line adjustment for discreet, comfortable downward tension.",
        shortDescription: "",
        description: 
            `
                <div class="product-quick-guide">

                    <div class="guide-item">
                        <strong>Main Use</strong>
                        <span>Downward tension line for T-tape restoration setups</span>
                    </div>

                    <div class="guide-item">
                        <strong>Cord Size</strong>
                        <span>2.5 mm low-profile cord designed to remain discreet under clothing</span>
                    </div>

                    <div class="guide-item">
                        <strong>Adjustment Method</strong>
                        <span>Taut-line hitch with optional shock cord for smooth tension control</span>
                    </div>

                    <a href="https://www.youtube.com/watch?v=69BXELe7ugM" class="decornone" target="_blank" rel="noopener noreferrer">
                    <div class="guide-item">
                        <strong>Video Link</strong>
                        <span>Click here to see video on how to tie the upgraded taut-line knot.</span>
                    </div></a>

                </div>
                <p><strong>Overview</strong></p>

                <p>The Tension Line is a lightweight downward tension accessory designed for discreet daily use. Built with a 2.5 mm cord, the line remains extremely thin under clothing while still providing reliable tension for T-tape restoration setups.</p>

                <p>The slim profile helps prevent snagging and avoids pulling on leg hair, making it comfortable for extended wear. When paired with a shock cord and taut-line hitch, the system allows quick tension adjustments while maintaining smooth, controlled pull.</p>

                <p><strong>Sitting Tip</strong></p>

                <p>When sitting for longer periods, adjust the sock cuff and guide the line up and over the knee. This reduces excess pull while seated. When standing again, simply return the line to its normal position by adjusting the sock cuff back up.</p>

                <p><strong>Setup Note</strong></p>

<p>This system uses a unique taut-line hitch for adjustment. The knot must be tied during setup, so please review the knot video before purchasing. Extra line length is included to accommodate different tension lengths, and a paracord stopper is provided. When tying the knot, allow approximately 4 inches of extra cord beyond your ideal loop length for proper adjustment size. The other end comes pre-tied (blue in picture, select color).</p>

            `
        ,
        note: "",
        images: [
            "../images/accessories/shockee.webp",
            "../images/accessories/shock-clip.webp"
        ],
        video: null,
        measurement: {
            enabled: false,
            label: "",
            placeholder: "",
            help: "",
            ranges: [
                { max: 1.5, price: 1 },
                { max: 15, price: 3 },
                { max: 20, price: 6 },
                { max: 25, price: 9 }
            ]
        },
        deviceOptions: [],
        bandColors: [],
        weightOptions: [],
        sizeOptions: [],
        colorOptions: [
            { value: "blue", label: "Blue as in picture", price: 0 },
            { value: "red", label: "Red", price: 0 },
            { value: "black", label: "Black", price: 0 },
            { value: "white", label: "White", price: 0 }
        ]
    },

    {
        slug: "talon-mount",
        name: "Talon Mount",
        basePrice: 12,
        inStock: false,
        seoDescription: "",
        shortDescription: "",
        description: 
`
<div class="product-quick-guide">

    <div class="guide-item">
        <strong>Main Use</strong>
        <span>Retains gripper cones during setup and provides leverage for valve removal</span>
    </div>

    <div class="guide-item">
        <strong>Material</strong>
        <span>Machined from 15-5 stainless steel for strength, corrosion resistance, and magnetic properties</span>
    </div>

    <div class="guide-item">
        <strong>Pump Compatibility</strong>
        <span>Allows the Pocket Pump to screw directly onto the mount during use</span>
    </div>

    <div class="guide-item">
        <strong>Magnetic Stability</strong>
        <span>Magnetic stainless steel can lightly anchor weights to boxer briefs to reduce sway while walking</span>
    </div>

</div>

<p><strong>Overview</strong></p>

<p>The Talon Mount is designed to stabilize gripper cones during device setup. When positioning the gripper onto the skin, the mount helps prevent the cones from shifting or slipping off the device body. This makes it easier to align everything properly while applying the gripper.</p>

<p>Once installed, the Talon Mount also serves as a convenient leverage point when removing or adjusting the valve. The increased radius makes it easier to unscrew the valve allowing more torque.</p>

<p><strong>Material Choice</strong></p>

<p>The mount is machined from 15-5 stainless steel, a high-strength alloy chosen for durability and corrosion resistance. Unlike many stainless steels, 15-5 also retains magnetic properties. This allows weights attached to the system to lightly anchor to boxer briefs, helping reduce sway while walking.</p>

<p><strong>Pocket Pump Compatibility</strong></p>

<p>The Pocket Pump can be threaded directly onto the Talon Mount while it is installed on the device. This allows quick access for inflation or pressure adjustments without needing to remove the mount.</p>

<p><strong>Talon Ring</strong></p>

<p>The Talon Ring is a modified washer designed to retain the gripper with a more minimal profile compared to the Talon Mount. This design keeps the system compact while also improving manufacturing efficiency.</p>

<p>The Talon Ring is included as part of the Raven Kit.</p>
`,
        note: "A basic add-on for users who want a simple hanging weight option.",
        images: [
            "../images/products/washer-1.jpg",
            "../images/products/washer-2.jpg"
        ],
        video: null,
        measurement: {
            enabled: false,
            label: "",
            placeholder: "",
            help: "",
            ranges: [
                { max: 1.5, price: 1 },
                { max: 15, price: 3 },
                { max: 20, price: 6 },
                { max: 25, price: 9 }
            ]
        },
        deviceOptions: [],
        bandColors: [],
        weightOptions: [],
        sizeOptions: [],
        colorOptions: []
    },

    {
        slug: "pocket-pump",
        name: "Pocket Pump",
        basePrice: 30,
        inStock: false,
        seoDescription: "",
        shortDescription: "",
        description: 
`
<div class="product-quick-guide">

    <div class="guide-item">
        <strong>Main Use</strong>
        <span>Compact inflation tool for balloon and air-assisted restoration setups</span>
    </div>

    <div class="guide-item">
        <strong>Inflation Method</strong>
        <span>Blow directly through the tube — no bulb pump required</span>
    </div>

    <div class="guide-item">
        <strong>Valve Control</strong>
        <span>Push-barb Schrader flip allows quick inflation, deflation, and pressure lock</span>
    </div>

    <div class="guide-item">
        <strong>Profile</strong>
        <span>Ultra-low profile tube rolls up easily for discreet carry or storage</span>
    </div>

</div>

<p><strong>Overview</strong></p>

<p>The Pocket Pump is a minimalist air tool designed for quick inflation and pressure control without relying on a traditional bulb pump. By simply pushing the barb inward and blowing through the tube, air can be delivered directly into the system using your lungs.</p>

<p>The threaded fitting allows the pump to screw onto the valve for controlled inflation or deflation. The barb tip functions as a Schrader valve flip. When pushed inward, it depresses the valve stem to allow airflow. Pulling the barb outward allows the valve to seal and hold pressure.</p>

<p>This design keeps the system extremely compact while still giving precise control over inflation. Minimal hardware. Maximum control.</p>

<p><strong>Balloon Preparation</strong></p>

<p>The Pocket Pump can also be used to remove air from a condom balloon before installing the device. Simply attach the pump and draw the air out through the tube to collapse the balloon for easier setup.</p>

<p><strong>Optional Squeeze Bulb</strong></p>

<p>An optional squeeze bulb can be added for users who prefer a traditional pump feel. The bulb attaches to the tube and allows inflation without blowing directly into the line.</p>

<p><strong>Low Profile Design</strong></p>

<p>The slim tubing and compact fittings allow the pump to be rolled up and tucked away when not in use. This makes it easy to carry as a backup inflation tool or store discreetly alongside your device.</p>
`,
        note: "A basic add-on for users who want a simple hanging weight option.",
        images: [
            "../images/accessories/pocketP.webp",
            "../images/accessories/pockbulb.webp"
        ],
        video: null,
        measurement: {
            enabled: false,
            label: "",
            placeholder: "",
            help: "",
            ranges: [
                { max: 1.5, price: 1 },
                { max: 15, price: 3 },
                { max: 20, price: 6 },
                { max: 25, price: 9 }
            ]
        },
        deviceOptions: [],
        bandColors: [],
        weightOptions: [
            { value: "delrin", label: "Delrin Plastic", price: 0 },
            { value: "stainless", label: "Stainless 304", price: 15 }
        ],
        sizeOptions: [],
        colorOptions: []
    },

    {
        slug: "o-zone",
        name: "O-Zone",
        basePrice: 30,
        inStock: false,
        seoDescription: "",
        shortDescription: "",
        description: `
            <div class="product-quick-guide">

                <div class="guide-item">
                    <strong>Main Use</strong>
                    <span>Multi-mode interface for T-tape inflation and Apex extension setups</span>
                </div>

                <div class="guide-item">
                    <strong>Material Options</strong>
                    <span>Available in stainless steel or lightweight Delrin</span>
                </div>

                <div class="guide-item">
                    <strong>Inflation Compatibility</strong>
                    <span>Works with the Phoenix to enable T-tape air inflation</span>
                </div>

                <div class="guide-item">
                    <strong>Extension Compatibility</strong>
                    <span>Supports Apex Flow Plate and Apex Index Tubes using the integrated set screws</span>
                </div>

            </div>

            <p><strong>Overview</strong></p>

            <p>The O-Zone is a modular interface component designed to expand the capabilities of the Kraven system. Depending on configuration, it can support air inflation with the Phoenix retainer or function as a structural interface for axial extension setups.</p>

            <p>Its compact design allows the same component to serve multiple restoration modes while maintaining compatibility across the system.</p>

            <p><strong>T-Tape Inflation</strong></p>

            <p>When paired with the Phoenix, the O-Zone creates a chamber that allows air inflation with T-tape. This setup enables both direct and indirect balloon inflation while maintaining the adhesive seal of the tape.</p>

            <p><strong>Apex Extension Compatibility</strong></p>

            <p>The O-Zone can also be used without the Phoenix as part of the Apex extension system. The integrated set screws allow the O-Zone to secure the Apex Flow Plate and Apex Index Tubes, creating a stable axial extension setup.</p>

            <p><strong>Static Twist Mode</strong></p>

            <p>A unique configuration is possible when the O-Zone is paired with the push plate without the Phoenix. In this setup, the O-Zone can apply controlled static twist tension to the T-tape fastening area.</p>

            <p>This method is only suitable when using T-tape, as the adhesive fastening area distributes tension across the skin. Without T-tape, there is typically insufficient skin grip and the risk of blood restriction increases.</p>

            <p><strong>Material Options</strong></p>

            <p>The O-Zone is available in stainless steel or Delrin. Stainless steel provides maximum durability and a slightly heavier feel, while Delrin offers a lightweight alternative with excellent strength and low moisture absorption.</p>

            <p><strong>System Compatibility</strong></p>

            <p>The O-Zone integrates with the Phoenix retainer, Apex Flow Plate, and Apex Index Tube system, allowing users to move between inflation and extension setups using shared components.</p>
            `,
            
        note: "A basic add-on for users who want a simple hanging weight option.",
        images: [
            "../images/products/washer-1.jpg",
            "../images/products/washer-2.jpg"
        ],
        video: null,
        measurement: {
            enabled: false,
            label: "",
            placeholder: "",
            help: "",
            ranges: [
                { max: 1.5, price: 1 },
                { max: 15, price: 3 },
                { max: 20, price: 6 },
                { max: 25, price: 9 }
            ]
        },
        deviceOptions: [],
        bandColors: [],
        weightOptions: [
            { value: "delrin", label: "Delrin Plastic", price: 0 },
            { value: "stainless", label: "Stainless 304", price: 15 }
        ],
        sizeOptions: [],
        colorOptions: []
    },

    {
        slug: "index-checker",
        name: "Index Checker",
        basePrice: 10,
        inStock: false,
        seoDescription: "",
        shortDescription: "",
        description: `
            <div class="product-quick-guide">

                <div class="guide-item">
                    <strong>Main Use</strong>
                    <span>Adds a precise 1/8" extension increment to Apex Index Tubes</span>
                </div>

                <div class="guide-item">
                    <strong>System Compatibility</strong>
                    <span>Designed for use with Apex Index Tubes and Kraven Tape devices</span>
                </div>

                <div class="guide-item">
                    <strong>Vent Design</strong>
                    <span>Internal vent allows air to pass through the tube</span>
                </div>

                <div class="guide-item">
                    <strong>Purpose</strong>
                    <span>Helps determine when you're ready for the next index increment</span>
                </div>

            </div>

            <p><strong>Overview</strong></p>

            <p>The Index Checker is a small precision accessory designed to extend Apex Index Tubes by an additional 1/8 inch. It inserts directly into the extension tube, providing a simple way to test the next indexed extension length.</p>

            <p>This tool works alongside the Apex indexed extension system, allowing users to quickly verify slightly longer extension positions without changing tubes or adjusting the O-ring line by one full index increment.</p>

            <p><strong>Vent Design</strong></p>

            <p>The Index Checker includes a vented channel so that air can still pass through the tube during use. This maintains the open flow path used by the Apex extension system.</p>

            <p><strong>Optional Spacer</strong></p>

            <p>An optional spacer can be paired with the Index Checker to test an additional extension level. The checker alone adds 1/8 inch, while the spacer allows a combined test length of 1/4 inch. This provides a simple way to evaluate multiple extension increments before committing to a new tube position.</p>

            <p><strong>System Compatibility</strong></p>

            <p>The Index Checker is designed to work with the Apex Index Tube system and integrates naturally with Kraven Tape devices.</p>
            `,

        note: "Not to be added to cart.",
        images: [
            "../images/products/fire-1.jpg",
            "../images/products/fire-2.jpg"
        ],
        video: null,
        measurement: {
            enabled: false,
            label: "",
            placeholder: "",
            help: "",
            ranges: []
        },
        deviceOptions: [],
        bandColors: [],
        weightOptions: [
            { value: "index-checker", label: "Index Checker Only", price: 0 },
            { value: "spacer", label: "Index Spacer", price: 5 }
        ],
        sizeOptions: [],
        colorOptions: []
    }

];
//Stack of Washers include option with o-zone

//index checker
//Free Kit
//Badge Reel Bracket

//flat E-strap(on hold due to sewing machine)
//O-zone, shortie (on hold)
//bolts (maybe for weight add on)
//Pulse Pump (needs testing)