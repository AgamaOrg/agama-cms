export interface BlogPost {
	title: string;
	excerpt: string;
	category: string;
	author: string;
	date: string;
	gradient: string;
	dotColor: string;
	labelColor: string;
	initials: string;
	slug: string | null;
	content: string;
	image?: string;
}

function parseDate(dateStr: string): Date {
	const parts = dateStr.split(", ");
	const monthDay = parts[0].split(" ");
	const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
	const month = monthNames.indexOf(monthDay[0]);
	const day = parseInt(monthDay[1], 10);
	const year = parseInt(parts[1], 10);
	return new Date(year, month, day);
}

export const posts: BlogPost[] = [
	{
		title: "From Capstone to Hackathon to Real-World Impact: The Story Behind VerdePM",
		excerpt:
			"What started as a college capstone project evolved into a hackathon-winning sustainability platform — and eventually became a tool that construction sites are using today to monitor their environmental footprint.",
		category: "Sustainability",
		author: "Jhered Miguel Republica",
		date: "Jul 18, 2026",
		gradient: "linear-gradient(135deg, #059669 0%, #10b981 50%, #34d399 100%)",
		dotColor: "#34d399",
		labelColor: "#059669",
		initials: "JMR",
		slug: "from-capstone-to-hackathon-to-real-world-impact",
		image: "/featured/verde.png",
		content: `When you walk past a construction site, it's easy to see only what's above ground.

The steel beams rising.

The concrete being poured.

The scaffolding wrapped around a growing structure.

What's harder to see is everything happening beneath the surface—not just underground, but in the data streams, sensor readings, and environmental metrics that most people never think about.

But for **Honeylet Igot**, that invisible layer of information was exactly where she wanted to focus.

## The Seed of an Idea

Every great project starts with a question.

For Honeylet, the question was simple:

*How can we help the construction industry become more sustainable?*

It wasn't a question she arrived at randomly. After spending time researching the environmental impact of the construction sector, she realized something important.

Buildings account for nearly 40% of global carbon emissions.

Construction sites consume massive amounts of water and electricity.

Waste management remains a persistent challenge across the industry.

Yet most construction companies lack the tools to measure—let alone manage—their environmental footprint.

That realization planted the seed for what would eventually become **VerdePM**.

## The Capstone Phase

Like many ambitious projects, VerdePM began inside a classroom.

It started as a capstone project during Honeylet's college years. The assignment was straightforward: identify a real-world problem and build something that could help solve it.

Honeylet chose sustainability in construction.

At first, the project was modest in scope. The early version of VerdePM focused on tracking basic environmental metrics. It was functional, but limited.

What made it special, however, was the vision behind it.

While most capstone projects aim to satisfy academic requirements, Honeylet built VerdePM with a different goal in mind.

She wanted it to be used.

Not just graded. Not just presented. Actually used by real construction companies to make real decisions about their environmental impact.

That mindset shaped every decision she made.

The interface had to be simple enough for site supervisors to understand.

The data had to be accurate enough for engineers to trust.

The insights had to be actionable enough for project managers to act on.

## The Hackathon Leap

When Honeylet told me about VerdePM, I knew immediately that this project had potential far beyond a classroom.

We decided to take it further.

We entered competitions. Pitch events. Hackathons.

Each one pushed the project in unexpected directions.

At one hackathon, we met industry professionals who gave us feedback that completely changed how we thought about the platform. They didn't just want to see data—they wanted to understand what it meant.

That feedback led us to rethink VerdePM's core value proposition.

Instead of being a passive monitoring tool, we transformed it into something more ambitious: a platform that could not only measure environmental metrics but also provide actionable recommendations for reducing a site's footprint.

Instead of just showing numbers on a dashboard, VerdePM would tell you exactly where you could improve and how.

That pivot turned out to be the breakthrough we needed.

## From Competition to Real Deployment

Winning competitions felt great.

Seeing VerdePM deployed on actual construction sites felt completely different.

The transition from hackathon project to real-world tool wasn't smooth. There were technical challenges we hadn't anticipated during the competition rounds.

Sensor calibration issues.

Data accuracy problems.

Integration hurdles with existing construction management software.

But the core idea held up under pressure.

Construction teams began using VerdePM to monitor their energy consumption in real time. They could see which equipment was drawing the most power. They could identify patterns in water usage. They could track waste disposal and find opportunities to reduce their environmental footprint.

And most importantly, they started making changes based on what the data showed them.

That's when we knew VerdePM was more than just a project.

It was a solution.

## What VerdePM Does Today

At its core, VerdePM is a sustainability monitoring platform built specifically for the construction industry.

It tracks key environmental metrics across four major areas:

- **Carbon emissions** — monitoring CO₂ output from equipment and operations
- **Energy consumption** — tracking electricity usage across the site
- **Water usage** — measuring consumption and identifying reduction opportunities
- **Waste management** — documenting disposal patterns and improvement areas

The platform uses IoT sensors placed throughout construction sites to collect data continuously. That information is processed and presented through an intuitive dashboard that site managers can access at any time.

The result is a real-time picture of a construction site's environmental impact—along with clear recommendations for how to reduce it.

## Looking Forward

VerdePM is still growing.

Every new construction site that adopts the platform teaches us something new about the challenges of sustainability monitoring.

Every piece of feedback pushes us to make the platform more useful.

What started as a college capstone project has evolved into a tool that's actually making a difference. Construction companies are using data from VerdePM to reduce their carbon footprint, cut energy costs, and operate more responsibly.

For Honeylet, that's the real victory.

Not the awards.

Not the recognition.

But the knowledge that something she built in a classroom is now helping construction sites around the country become more sustainable.

That's what building for impact really looks like.`,
	},
	{
		title: "From Chaos to BatchMail: How We Built Our Own Email Automation System for Arduino Day Philippines 2026",
		excerpt:
			"When people attend an event, they usually only see the polished side of things. Here's the untold story of building BatchMail from scratch.",
		category: "Engineering",
		author: "Jhered Miguel Republica",
		date: "Jul 17, 2026",
		gradient: "linear-gradient(135deg, #6d28d9 0%, #7c3aed 50%, #a78bfa 100%)",
		dotColor: "#a78bfa",
		labelColor: "#7c3aed",
		initials: "JMR",
		slug: "from-chaos-to-batchmail",
		image: "/featured/batchmail.png",
		content: `When people attend an event, they usually only see the polished side of things—the registration forms, confirmation emails, reminders, certificates, and thank-you messages. Everything seems to arrive exactly when it's supposed to.

What they don't see is the amount of work happening behind the scenes.

During the preparation for **Arduino Day Philippines 2026**, one challenge kept slowing us down: email management.

It sounded simple at first.

Send confirmation emails.

Send event reminders.

Send post-event announcements.

Send certificates.

But when hundreds of participants are involved, "just sending emails" quickly becomes one of the most repetitive and time-consuming parts of organizing an event.

## The Problem We Didn't Know We Had

At the beginning of the project, we didn't have a reliable way to automate any of it.

Every email had to be prepared manually or through methods that weren't scalable. Every new announcement meant repeating the same tedious process over and over again.

It wasn't just inefficient—it also increased the chances of making mistakes.

Missing a recipient.

Sending the wrong template.

Forgetting follow-up emails.

As the event timeline became tighter, we realized that continuing with manual workflows simply wasn't sustainable.

We started looking for alternatives.

Surely there had to be something that could automate our process.

Unfortunately, none of the available options matched exactly what we needed. Some were too expensive, others were overly complicated, and many required workflows that didn't fit how our organizing team operated.

Instead of adapting ourselves to another platform, one thought kept coming back:

**What if we just built our own?**

## AutoMail: The Beginning

Like many software projects, BatchMail didn't start with its final name.

It started as **AutoMail**.

The idea was straightforward: create a simple application capable of sending bulk emails with as little effort from the user as possible.

Simple idea.

Not-so-simple execution.

We went through multiple prototypes.

Some worked partially.

Others completely failed.

Every version taught us something new, but every improvement also uncovered another problem waiting to be solved.

The closer we got to the event, the more pressure we felt.

Deadlines were approaching.

The organizing team needed a solution.

Time wasn't on our side.

## Taking the Leap

Eventually, I decided to take ownership of the project.

Instead of waiting for another solution, I started building one from the ground up.

It wasn't a matter of creating something perfect.

It was about creating something that simply worked.

For days, my routine revolved around writing code, testing edge cases, fixing bugs, redesigning interfaces, and repeating the entire process again.

There were moments when a feature worked perfectly during testing, only to fail the moment another one was introduced.

There were nights when progress felt incredibly slow.

But every small improvement brought the project one step closer to becoming something the team could actually rely on.

## Designing for Everyone

One decision became surprisingly important early on.

I didn't want BatchMail to be a tool that only developers could understand.

Event organizers aren't always programmers.

Some have technical backgrounds.

Many don't.

If every new volunteer needed a tutorial just to send emails, then the software had already failed one of its primary goals.

Instead of focusing solely on functionality, I spent considerable time making the interface intuitive.

Buttons needed to be obvious.

Workflows needed to make sense.

The application had to guide users naturally without requiring them to understand what was happening behind the scenes.

Good software isn't just about writing efficient code.

It's about making complicated tasks feel simple.

## From AutoMail to BatchMail

As development continued, the project slowly grew beyond its original concept.

It wasn't just automating emails anymore.

It was becoming a platform that simplified one of the most stressful parts of event management.

Somewhere along the journey, the name **AutoMail** no longer felt like it represented what the project had become.

It needed an identity that reflected its purpose.

That's when **BatchMail** was born.

The new name was simple, memorable, and captured exactly what the application was built to do.

More importantly, it represented the countless iterations, failed prototypes, late-night debugging sessions, and lessons learned throughout development.

## More Than Just an Email Tool

Looking back, BatchMail wasn't really about sending emails.

It was about solving a real problem.

Every feature existed because someone on the organizing team experienced a pain point.

Every improvement came from asking one simple question:

*"How can we make this easier?"*

That's one of the biggest lessons I took away from this project.

The best software doesn't begin with technology.

It begins with people.

Technology simply becomes the tool that delivers the solution.

## Looking Ahead

BatchMail started as an urgent solution for Arduino Day Philippines 2026.

Today, I see it as something much bigger.

The experience taught me that meaningful software isn't created by chasing flashy ideas. It's created by paying attention to everyday frustrations and having the willingness to solve them.

What began as a stressful race against deadlines eventually became one of the most rewarding projects I've worked on.

Some projects start with inspiration.

Ours started with necessity.

And sometimes, that's exactly what innovation looks like.`,
	},
].sort((a, b) => parseDate(b.date).getTime() - parseDate(a.date).getTime());
