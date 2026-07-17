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
}

export const posts: BlogPost[] = [
	{
		title: "The Art of Visual Storytelling Through a Lens",
		excerpt:
			"Exploring how composition, light, and emotion come together to create narratives that linger long after the shutter clicks.",
		category: "Photography",
		author: "Maria Santos",
		date: "Jun 12, 2026",
		gradient: "linear-gradient(135deg, #f5a341 0%, #f7c948 50%, #ffd966 100%)",
		dotColor: "#ffd966",
		labelColor: "#f5a341",
		initials: "MS",
		slug: null,
		content: "",
	},
	{
		title: "Designing With Intent: Why Every Pixel Matters",
		excerpt:
			"A deep dive into our design philosophy — where minimalism meets meaning in every project we craft.",
		category: "Design",
		author: "James Reyes",
		date: "May 28, 2026",
		gradient: "linear-gradient(135deg, #39a6f7 0%, #5bc0ff 50%, #8ad4ff 100%)",
		dotColor: "#8ad4ff",
		labelColor: "#39a6f7",
		initials: "JR",
		slug: null,
		content: "",
	},
	{
		title: "Behind the Scenes of a Brand Launch Campaign",
		excerpt:
			"From mood boards to final deliverables — an inside look at how we brought a brand identity to life.",
		category: "Branding",
		author: "Cathy Lim",
		date: "May 10, 2026",
		gradient: "linear-gradient(135deg, #3bc72a 0%, #6ee85e 50%, #9cf58e 100%)",
		dotColor: "#9cf58e",
		labelColor: "#3bc72a",
		initials: "CL",
		slug: null,
		content: "",
	},
	{
		title: "Finding Light in Unexpected Places",
		excerpt:
			"Sometimes the best shots come from the most ordinary moments. Here is how we stay inspired every day.",
		category: "Photography",
		author: "Nick Cruz",
		date: "Apr 22, 2026",
		gradient: "linear-gradient(135deg, #f5a341 0%, #e07a5f 50%, #c06c84 100%)",
		dotColor: "#c06c84",
		labelColor: "#f5a341",
		initials: "NC",
		slug: null,
		content: "",
	},
	{
		title: "The Tools That Power Our Creative Workflow",
		excerpt:
			"A candid roundup of the cameras, software, and gear we rely on to deliver consistent quality.",
		category: "Process",
		author: "Gladwin Tan",
		date: "Apr 5, 2026",
		gradient: "linear-gradient(135deg, #7c5cbf 0%, #a78bfa 50%, #c4b5fd 100%)",
		dotColor: "#c4b5fd",
		labelColor: "#7c5cbf",
		initials: "GT",
		slug: null,
		content: "",
	},
	{
		title: "Why Authenticity Always Wins in Visual Content",
		excerpt:
			"In a world of filters and polish, raw honesty cuts through the noise. Here is why we lean into the real.",
		category: "Insights",
		author: "Hani Reyes",
		date: "Mar 18, 2026",
		gradient: "linear-gradient(135deg, #e05a7a 0%, #f472b6 50%, #f9a8d4 100%)",
		dotColor: "#f9a8d4",
		labelColor: "#e05a7a",
		initials: "HR",
		slug: null,
		content: "",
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
		content: `# From Chaos to BatchMail: How We Built Our Own Email Automation System for Arduino Day Philippines 2026

*By Jhered Miguel Republica · Jul 17, 2026*

When people attend an event, they usually only see the polished side of things—the registration forms, confirmation emails, reminders, certificates, and thank-you messages. Everything seems to arrive exactly when it's supposed to.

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
];
