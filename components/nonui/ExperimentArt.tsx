import Image from "next/image";
import type { Experiment } from "@/lib/experiments";

export function ExperimentArt({
  experiment,
  large = false,
}: {
  experiment: Experiment;
  large?: boolean;
}) {
  return (
    <span className="experimentArt" aria-hidden="true">
      <Image
        src={"art" in experiment ? experiment.art : "/experiments.png"}
        fill
        alt=""
        priority={large}
        sizes={
          large
            ? "(max-width:760px) 150vw, 108vw"
            : "(max-width:760px) 270px, 540px"
        }
        style={{ objectFit: "cover", objectPosition: experiment.position }}
      />
    </span>
  );
}
