import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
  app.event("member_joined_channel", async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
      const message = await say(
        `OMG no way! :hii: <@${event.user}>! this my super cool github tracking channel :github:`,
      );

      await say({
        blocks: [
          {
            type: "section",
            text: {
              type: "mrkdwn",
              text: "click to say :hii:",
            },
            accessory: {
              type: "button",
              text: {
                type: "plain_text",
                text: "say :hii:",
              },
              action_id: "say_hii",
              value: message.ts!,
            },
          },
        ],
      });
    }
  });

  app.action("say_hii", async ({ body, ack, client, action }) => {
    await ack();

    await client.chat.postMessage({
      channel: body.channel!.id,
      text: `<@${body.user.id}>! says hii :hii:`,
      thread_ts: (action as any).value,
    });
  });

  app.message("github", async ({ message, say }) => {
    if (
      message.subtype === undefined ||
      message.subtype === "bot_message" ||
      message.subtype === "file_share" ||
      message.subtype === "thread_broadcast"
    ) {
      await say({
        text: `IS THAT THE GIT OF THE HUB :github:?? <@${message.user}> is USING THE HUB OF THE GIT :ahhhhhh:`,
        thread_ts: message.ts,
      });
    }
  });

  await app.start(process.env.PORT || 3000);

  app.logger.info("Your super cool, amazing slack welcomer bot is running!");
})();
