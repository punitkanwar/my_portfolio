export const RESUME_PATH: string | null = null;

export function ResumeDownloadButton({
  className,
}: {
  className: string;
}) {
  if (RESUME_PATH) {
    return (
      <a href={RESUME_PATH} download className={className}>
        Download Resume
      </a>
    );
  }

  return (
    <button
      type="button"
      disabled
      aria-disabled="true"
      title="Add the updated software engineering resume to enable this download."
      className={`${className} cursor-not-allowed opacity-50`}
    >
      Download Resume
    </button>
  );
}
