import { Link } from "react-router-dom";
import PageShell, { Section } from "../components/daily-video-uploader/PageShell";

function External({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-link break-words">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function List({ items }) {
  return (
    <ul className="list-disc space-y-2 pl-5">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

const Email = () => <a href="mailto:support@zynclo.com" className="text-link">support@zynclo.com</a>;

export default function DailyVideoUploaderPrivacy() {
  return (
    <PageShell backTo="/daily-video-uploader" backLabel="App home" title="Privacy Policy">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-5xl">Daily Video Uploader Privacy Policy</h1>
      <p className="mt-4 text-slate-600 dark:text-slate-300">
        Last updated: <time dateTime="2026-12-26">December 26, 2026</time>
      </p>
      <p className="mt-1 text-slate-600 dark:text-slate-300">Contact: <Email /></p>
      <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
        Daily Video Uploader is a personal desktop tool. Only its owner uses it, with their own Google account and YouTube channel. It is not offered to the public.
      </p>

      <div className="mt-10 space-y-3">
        <Section title="YouTube API Services">
          <p>
            Daily Video Uploader uses YouTube API Services. The <External href="https://www.youtube.com/t/terms">YouTube Terms of Service</External> and the <External href="https://policies.google.com/privacy">Google Privacy Policy</External> apply.
          </p>
        </Section>

        <Section title="Google data the app accesses">
          <p>
            The app asks for one Google permission: <code className="break-all text-sm">https://www.googleapis.com/auth/youtube</code>. Google describes it as permission to manage your YouTube account. The app uses it to read:
          </p>
          <List
            items={[
              "The channel's ID, name, handle and statistics, such as the number of videos.",
              "A video's ID, title, description, tags, status, privacy setting and processing details.",
            ]}
          />
          <p>It also receives a login token from Google, which lets it connect without a new login each time.</p>
        </Section>

        <Section title="Why it needs this data">
          <List
            items={[
              "To upload the owner's videos with their title, description, tags and settings.",
              "To show which channel is connected.",
              "To check a video's status.",
              "To change a video's title, description, tags, thumbnail or privacy setting when the owner asks.",
            ]}
          />
          <p>The app uses Google data only for these purposes and nothing else.</p>
        </Section>

        <Section title="Where data is stored">
          <p>
            The login token is stored in a file on the owner&apos;s computer. Only the owner&apos;s user account on that computer can open the file. The app does not encrypt the file itself, but the computer&apos;s disk is encrypted.
          </p>
          <p>The app keeps no upload history or logs, and makes no copies of the videos.</p>
        </Section>

        <Section title="The AI assistant">
          <p>
            An AI assistant operates the app on the owner&apos;s instructions. This is mainly Claude by Anthropic, but the owner can switch to any other AI model (LLM). These details pass through the AI model in use:
          </p>
          <List
            items={[
              "The video's title, description, tags and settings, and the file paths of the video and its thumbnail.",
              "The channel and video details that the app reads from YouTube.",
            ]}
          />
          <p>
            The app does not send the login token or the video file to the AI model. Videos and thumbnails are finished before the app is used, sometimes with help from an AI model. The app uploads them as they are and does not edit them.
          </p>
          <p>
            Chats go to the company that provides the AI model in use, which handles them under its own privacy policy. For Claude, this is the <External href="https://www.anthropic.com/legal/privacy">Anthropic Privacy Policy</External>. If a model is unavailable, the chat may go to another AI provider.
          </p>
          <p>
            The assistant runs in an app called Jcode. Jcode saves chats on the owner&apos;s computer. It sends usage and performance data about AI sessions to its maker, but not the text of the chats.
          </p>
        </Section>

        <Section title="Who data is shared with">
          <List
            items={[
              "Google and YouTube, to log in, upload videos and manage them.",
              "The provider of the AI model in use. This is mainly Anthropic, as described above.",
            ]}
          />
          <p>The uploader itself connects only to Google.</p>
        </Section>

        <Section title="How long data is kept and how to delete it">
          <List
            items={[
              "Login token: kept until the owner deletes the token file from their computer.",
              "Chats that contain YouTube data: deleted by the owner within 30 days.",
              "Uploaded videos: kept on YouTube until the owner deletes them there.",
            ]}
          />
          <p>
            To stop the app&apos;s access to Google data, remove Daily Video Uploader at <External href="https://myaccount.google.com/permissions">myaccount.google.com/permissions</External>. The saved login token then stops working.
          </p>
          <p>For questions or deletion requests, email <Email />.</p>
        </Section>

        <Section title="Google API Services User Data Policy">
          <p>
            Daily Video Uploader&apos;s use and transfer of information received from Google APIs to any other app will adhere to the <External href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</External>, including the Limited Use requirements.
          </p>
        </Section>

        <Section title="This website">
          <p>
            These web pages use no analytics or cookies. If you switch between light and dark mode, your choice is saved in your browser. The site is hosted on GitHub Pages, and GitHub logs visitors&apos; IP addresses for security.
          </p>
        </Section>

        <Section title="Changes to this policy">
          <p>If the way the app handles data changes, this page and its date will be updated.</p>
        </Section>
      </div>

      <Link to="/daily-video-uploader" className="button button-primary mt-8">Back to Daily Video Uploader</Link>
    </PageShell>
  );
}
