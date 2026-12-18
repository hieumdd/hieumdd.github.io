import { site } from "../lib/site";

const labels = { github: "GitHub", linkedin: "LinkedIn", email: "Email" };

export const SocialLinks = ({
  include,
}: {
  include: (keyof typeof labels)[];
}) => {
  return include.map((key) => (
    <a
      key={key}
      href={site.links[key]}
      className="py-1 hover:text-base-content"
    >
      {labels[key]}
      {key !== "email" && <span aria-hidden="true"> ↗</span>}
    </a>
  ));
};
