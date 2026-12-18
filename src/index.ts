import { App } from "@slack/bolt";
import { config } from "dotenv";
import { getHeapStatistics } from "node:v8";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Welcome <@${event.user}>! :hii:`)
        }
    });

    app.message('hi', async ({ message, event, client }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await client.reactions.add({
                channel: message.channel,
                name: 'hii',
                timestamp: message.ts,
            });
        };
    });

    app.message('hello', async ({ message, event, client }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await client.reactions.add({
                channel: message.channel,
                name: 'hii',
                timestamp: message.ts,
            });
        };
    });

    app.message('yall', async ({ event, say }) => {
        if (event.subtype === undefined) {
            if (event.user === process.env.JAME_ID) {
                await say('<!subteam^S0B3BJSPCFM> ^^')
            }
        }
    })


    await app.start(process.env.PORT || 3000);

    app.logger.info('Your slack bot is running')
})();