// The Claire Gouze interview, turn by turn, from the cleaned interview's automatic transcript (teach-copywriting
// sources, claire-gouze-interview.txt). The words are as spoken, with three edits: the names the transcription
// misheard are corrected (the user's name, nao, nao's co-founder Christophe Blefari, Cursor, Claude Code, Substack);
// one "like" is dropped in "I would recommend having a deterministic way of testing"; and a stray closing
// "Thank you." after the recording's silence is left out. Paragraph breaks are editorial.
export type Speaker = "host" | "guest";

export interface Turn {
  speaker: Speaker;
  paragraphs: string[];
}

export const claireGouzeInterview: Turn[] = [
  {
    "speaker": "host",
    "paragraphs": [
      "Welcome, everyone. Here's Stéphane Furderer with an amazing guest today, Claire, that will join us to talk about, you know, the context layer for insurance. I'm so excited about this conversation. Welcome, Claire."
    ]
  },
  {
    "speaker": "guest",
    "paragraphs": [
      "Thank you. I'm excited to be here."
    ]
  },
  {
    "speaker": "host",
    "paragraphs": [
      "I prepared a couple of introductions to talk about. So you came out of business school, you taught yourself data science, and you are kind of the first business hire at BCG Gamma. And you built Sunday's data stack from scratch. And in 2024, that's kind of the pivotal moment for you where you co-founded nao Labs with your partner, Christophe Blefari. And you went through Y Combinator in spring 2025. And today, nao is an amazing open source solution for analytics to be the context layer with more than 2000 GitHub stars, as we are talking now, and running in production. I've seen more than 80 plus companies."
    ]
  },
  {
    "speaker": "guest",
    "paragraphs": [
      "200 now."
    ]
  },
  {
    "speaker": "host",
    "paragraphs": [
      "200. Okay, that's great. And what I found amazing is the way that you are structuring your ideas and you have published, you know, a playbook. I think this is for me, this is kind of the Bible of analytics. And context layer. Welcome, Claire. And yeah, the floor is yours. If you want to talk a little bit about yourself and your solution."
    ]
  },
  {
    "speaker": "guest",
    "paragraphs": [
      "Yeah, I mean, I think it was a great introduction. I think the way I present myself, usually is that, yes, I'm the co-founder of nao, but I'm also an ex-data practitioner. I spent, yeah, six years in data before building nao. And both my co-founder and I, we were coming from this data background. So that's why we were really thinking of how can we actually build AI tools that are fit for the data space specifically. Because often the data teams just like get crumbs of what's built for software engineers, but there's a lot of differences in the two topics.",
      "So we started nao like two years ago when Cursor was just starting, like a few people were using Cursor. So the first product we released was a Cursor for data. So an ID connected to the data so that data team can actually start building pipelines with an agent that has the data knowledge and the data context. So the first product we built was really around data engineering, data modeling and facing the data team.",
      "And fast forward, like one year later, Claude Code came out, Cursor like got integrated with Data Warehouse, with the MCP. So things were moving very quickly. And then it made less sense to have a product for data teams on this chain of work. So that's why one year after we created nao, we pivoted to a new product, which is our current product, which is the open source framework for analytics agents.",
      "And the reason why we went for that is that we saw all the data teams and all the analytics team wanting to analyze their data with agents, but they were not trusting it. There was a lot of products in the market out there, but they didn't know which one to use. They were not really using any. So we were trying to find the missing piece, the product that they would actually want to use. That's why we made it open source, because we wanted to build a common language, a common framework for anyone to build their analytics agents. The same way that dbt was like the common language for data modeling, for example."
    ]
  },
  {
    "speaker": "host",
    "paragraphs": [
      "And I would love to be a little bit in your head just to understand, OK, what did you see in that moment? Was it a gradual, was it more an aha moment where you were working in the middle of the night and to say, OK, now we need to take another direction?"
    ]
  },
  {
    "speaker": "guest",
    "paragraphs": [
      "Yeah, I think there was a period of six months where we were talking to data teams to sell our data ID. And they didn't really care that much because it was just like their internal tooling. And I think data teams care about what they show to the business. So they were always talking about like their analytics agent topic, which was not what we were solving. But we really didn't want to go that way because we knew there were so many players doing that already, like the warehouses, the BI tools, the text to SQL tools, the generalist agents, like there were so many solutions out there where like this is such a bad idea, such a like red ocean market. Let's not go there.",
      "But after like six months hearing people like we want to go to do this, we don't know how to do that. We kind of like sit with Christophe and we were like, well, that's weird. Everyone tells us like they don't know how to do that. But we see so many solutions to do it. Why? Like we want to understand why.",
      "And that's kind of how we realized like all the solutions in the market were quite similar in the way like there were black boxes. They were not really configurable. There were too out of the box for the data teams to trust.",
      "So, yeah, I think it was a long pass. It was actually a product we thought we would never go for. But then when we realized that we could have a different angle, that's when we thought like we could bring some value on it."
    ]
  },
  {
    "speaker": "host",
    "paragraphs": [
      "And I really love what you just said. Also, to hear your clients and talking about having trust issues. I think this is a thing that I'm facing also a lot with, you know, people in the insurance industry. When we are talking about AI, we are always, you know, risk adverse and we want to do the step, you know, the stuff step by step and to understand what we are doing. You have this layer of observability, auditability, trustability, et cetera. And this is what I really loved when I discovered your solution. I think it was more than a year ago with this open framework. It's kind of simple enough for me to understand with the MD files and the structure and I have the hands on the rules.",
      "So for people who don't really know what we are talking about, I just want to show, you know, the product so that people can have a visual. Basically, this is kind of the product, right? What I really loved is the way to set up the solution is super easy. Basically, you plug into your data and you can directly to start working on it and then you can start to talk with your data. So that's my 30 seconds on your product. How would you describe that now that you have more experience with people working in the insurance industry?"
    ]
  },
  {
    "speaker": "guest",
    "paragraphs": [
      "Yeah. So I think we actually describe nao as like a framework to build an ethics agent. And I say a framework because the goal is for you to personalize your framework to your own company, your own context, your own like interface.",
      "And basically nao has two main components. One is the context layer piece that is going to be just a file system of context. And the goal is that you define your context, your metrics, the description of your data, your business knowledge. So it's very flexible.",
      "And then the second piece is the interface. So you can see here nao is a verticalized agent. So there's already a lot of building functionality on building dashboards, deep diving dashboards, filters, these kind of things. And you can actually personalize a lot your UI so that it actually becomes like an internal tool almost. So that's why, yeah, we want to provide a harness and that every company build on that."
    ]
  },
  {
    "speaker": "host",
    "paragraphs": [
      "Let's say I'm a team. I really want to. Okay. I know that I have these databases that I'm not leveraging enough. And I really want to start to build this context layer, but I have no experience with AI or I'm just discovering that or I'm not talking enough with IT. Where should I start just to start to promote that internally? And what would be the best path forward?"
    ]
  },
  {
    "speaker": "guest",
    "paragraphs": [
      "Yeah. I mean, the goal for me, I mean, the advice I give is always to start simple and just start with what you have currently. I see a lot of data teams think or actuaries think like, first, I need to build more documentation. I need to build more things. Like, well, maybe not. Maybe like, let's try to test your agent on what you have now and see where you can go from there.",
      "So the goal of nao being open source is also that you can test it very easily locally. You don't need to go through like a procurement process or anything. So you can just use the open source package and locally connect it to your warehouse. And then you can start chatting locally with the data.",
      "And then I would recommend just like test a few questions that you have. Think about your core KPIs, the one that you analyze all the time. And start asking questions to the agent. And the agent will show you like what context it uses. So if it fails, you will understand why it's not like answering correctly. Maybe it's missing a piece of definition, documentation or an access to a table.",
      "And then you can improve bit by bit. Basically, you just add context and re-ask the question and see if it improves.",
      "And I think once you have done this process, you can then have a demo you can show to other teams. And many like show the process you have done. Like the agent was not answering well first. And then you gave a piece of context. And then it answered better. So that gives a lot of potential of you can do that for the rest of your, like KPIs and company too."
    ]
  },
  {
    "speaker": "host",
    "paragraphs": [
      "I know you've added also a lot of new features to your product for actuaries. We are always, okay, we have this data that we have to build a matrix. And just to analyze the business, the trend, etc. But we are also super interested with, you know, expanding that to a more predictive framework, etc. We're just curious about, you know, what are the, on the roadmap and what is exciting you right now?"
    ]
  },
  {
    "speaker": "guest",
    "paragraphs": [
      "Yeah, so we want people to build some data apps with nao. So there are several features for that. One first feature, which I think you experimented, was like the Python code execution, which means that you can do more than just querying with SQL. You can actually run some scripts of forecasting, of, you know, even like importing a Python package that you have and have nao used that. That's the first thing.",
      "And then second thing that we built is now you can build very custom apps in nao. So for example, if you want to create a simulation app where you can enter hypotheses and see the output, that's also something you can build with nao."
    ]
  },
  {
    "speaker": "host",
    "paragraphs": [
      "Oh, that's super smart. And one, I think it might be a bit too technical, but it's just a personal question that I have regarding the evaluation framework. I think, okay, I have the TSM that is working, but how to evaluate, you know, the accuracy of that. Can you talk a bit more about your thinking about the eval frameworks and, you know, where the industry is today?"
    ]
  },
  {
    "speaker": "guest",
    "paragraphs": [
      "I think more and more companies now are going to the eval framework because I think it's become mandatory. Like when I started evaluating solutions one year ago, I found like barely any solution with an evaluation framework. And now I would say like the main agency BI solution have them. And yeah, they just have different ways of like managing it. Some are in the UI, some are as code. So like, it's a bit different.",
      "And I think that's still not a consensus of what an evaluation should be. Like we made a strong decision that we don't want LLM as a judge evaluation because we want a deterministic way of evaluating the numbers. But some solution will just like throw an LLM to judge the answer.",
      "And what I get from nao is that we are open source. So once again, like it's up to the data team to change the test if they want to include the LLM as a judge or if they want to check that a specific step was done by the agent. So yeah, I guess like the more flexible the framework is, the better it is for the data teams.",
      "But for me, I would recommend having a deterministic way of testing because eventually we want the numbers to be right. And like we don't need LLM to tell that we need like a strict code review."
    ]
  },
  {
    "speaker": "host",
    "paragraphs": [
      "What is the question I haven't asked and I should have asked you?"
    ]
  },
  {
    "speaker": "guest",
    "paragraphs": [
      "I mean, I think like the topic that's on everyone's mind right now, what I see is should we just like kill our BI tool and do everything in our agents? Because like, you know, Codex started having charts and then code release code dashboards. So like I think a lot of data teams and maybe actuaries also wonder if they need to have a BI tool.",
      "And like my answer to that would be like, what are you doing to do about first observability and second like vendor looking? I think there's a reason why we have different software for like CRM and BI because we don't want to have everything locked in the same vendor.",
      "So yeah, if you build all your BI on Codex dashboard and then I don't know, like OpenAI start having way better models, like are you going to stay and migrate all your BI? Like that's a bit of a shame.",
      "And then I think like the piece where a lot of teams hit a glass ceiling when they use Codex dashboard, for example, is on observability because you can not really see and control what people do with your data agent if they use it through Codex. So you don't know if the agent gives bad number and you cannot improve the agent to do better if you don't see how it's doing right now."
    ]
  },
  {
    "speaker": "host",
    "paragraphs": [
      "Last time I used, there was a kind of thumb up, a thumb down, this kind of way of collecting feedback in nao directly. Have you improved that or how do you manage this observability layer?"
    ]
  },
  {
    "speaker": "guest",
    "paragraphs": [
      "Yeah, so we released a few months ago, I think now, the recommendation of Context. Basically, there's an agent that is going to scan the conversation that your users have with nao. And the agent is going to detect if there are some challenges from the user and some context that should be fixed or improved.",
      "And it's also going to detect, like, for example, recurring analysis that users do to suggest building skills to make the agent more efficient, for example.",
      "So it really allows to create a feedback loop. Like if some user is having a bad conversation, next time it's going to be better."
    ]
  },
  {
    "speaker": "host",
    "paragraphs": [
      "Thank you so much for sharing all of that, Claire. This is a blast, as always, just to have you and to have a consumer session with you. Where could people go to find more about your solution?"
    ]
  },
  {
    "speaker": "guest",
    "paragraphs": [
      "Yeah, well, I mean, they can connect on LinkedIn. I'm quite active on LinkedIn and post a lot of content there. Always happy to chat with people there too.",
      "And I also have a Substack called New AI Order where I publish a lot of things around context and data. So that's the two main channels."
    ]
  },
  {
    "speaker": "host",
    "paragraphs": [
      "So for all the actuaries out there, I will put also the link to the playbook, the agent playbook, just read that. This is an amazing resources.",
      "And I love the energy of your team. How many people are on your team right now? Because you group, right?"
    ]
  },
  {
    "speaker": "guest",
    "paragraphs": [
      "Yeah, we're five now."
    ]
  },
  {
    "speaker": "host",
    "paragraphs": [
      "Oh, wow. Congrats. So let's follow the journey of nao. Thank you so much, Claire, for everything today."
    ]
  },
  {
    "speaker": "guest",
    "paragraphs": [
      "Thank you, Stéphane."
    ]
  },
  {
    "speaker": "host",
    "paragraphs": [
      "Thank you."
    ]
  },
  {
    "speaker": "guest",
    "paragraphs": [
      "Thank you."
    ]
  }
];
