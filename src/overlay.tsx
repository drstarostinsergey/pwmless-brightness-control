/*
 * PWMLess Brightness Control
 * Copyright (C) 2024 Daniel Stoynev
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 *  * This project is derived from MagicBlackDecky (https://github.com/steam3d/MagicBlackDecky)
 * which is copyright (c) libvibrant and licensed under GNU General Public License v3.0.
 */

import { findModuleExport } from "@decky/ui";
import { FC, useEffect } from "react";

enum UIComposition {
  Hidden = 0,
  Notification = 1,
  Overlay = 2,
  Opaque = 3,
  OverlayKeyboard = 4,
}

type UseUIComposition = (composition: UIComposition) => {
  releaseComposition: () => void;
};

const useUIComposition: UseUIComposition = findModuleExport(
  (candidate) =>
    typeof candidate === "function" &&
    candidate.toString().includes("AddMinimumCompositionStateRequest") &&
    candidate.toString().includes("ChangeMinimumCompositionStateRequest") &&
    candidate.toString().includes("RemoveMinimumCompositionStateRequest") &&
    !candidate.toString().includes("m_mapCompositionStateRequests"),
) as UseUIComposition;

const UICompositionProxy: FC = () => {
  const { releaseComposition } = useUIComposition(UIComposition.Notification);
  useEffect(() => releaseComposition, [releaseComposition]);
  return null;
};

const Overlay = ({
  opacity = 0.5,
  backgroundColor = "black",
}: {
  opacity?: number;
  backgroundColor?: string;
}) => (
  <div
    id="brightness_bar_container"
    style={{
      left: 0,
      top: 0,
      width: "100vw",
      height: "100vh",
      background: backgroundColor,
      zIndex: 7001,
      position: "fixed",
      opacity,
      pointerEvents: "none",
    }}
  >
    <UICompositionProxy />
  </div>
);

export default Overlay;