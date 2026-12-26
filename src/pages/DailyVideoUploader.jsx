import { Link } from "react-router-dom";
import PageShell, { Section } from "../components/daily-video-uploader/PageShell";

export default function DailyVideoUploader() {
  return (
    <PageShell backTo="/" backLabel="Zynclo" title="Daily Video Uploader">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-5xl">Daily Video Uploader</h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
        A personal desktop tool that its owner uses to upload videos to their own YouTube channel.
      </p>
      <Link to="/daily-video-uploader/privacy" className="button button-primary mt-8">Read the privacy policy</Link>

      <div className="mt-12 space-y-3">
        <Section title="What it does">
          <p>
            Daily Video Uploader uploads each video, with its title, description and tags, to the owner&apos;s YouTube channel through the YouTube Data API.
          </p>
          <p>It can also check a video&apos;s status and change its title, description, tags, thumbnail and privacy setting.</p>
          <p>An AI assistant operates the tool on the owner&apos;s instructions. This is mainly Claude, but the owner can switch to any other AI model (LLM).</p>
        </Section>
        <Section title="Who it is for">
          <p>Only its owner uses this tool. It is not offered to the public.</p>
          <p>Daily Video Uploader is not affiliated with or endorsed by YouTube or Google.</p>
        </Section>
        <Section title="Contact">
          <p>
            Questions? Email <a href="mailto:support@zynclo.com" className="text-link">support@zynclo.com</a>.
          </p>
        </Section>
      </div>
    </PageShell>
  );
}
