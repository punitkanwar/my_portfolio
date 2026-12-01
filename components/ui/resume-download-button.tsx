export const RESUME_PATH = "/resume.pdf";

export function ResumeDownloadButton({
  className,
}: {
  className: string;
}) {
  return (
    <a href={RESUME_PATH} download className={className}>
      Download Resume
    </a>
  );
}
