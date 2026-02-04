import React from "react";

export default function Avatar() {
  return (
    <div className="flex flex-col gap-4">
      <div className="avatar">
        <div className="w-24 rounded-full">
          <img src="https://img.daisyui.com/images/profile/demo/yellingcat@192.webp" />
        </div>
      </div>
   

      <div className="avatar-group -space-x-6">
        <div className="avatar">
          <div className="w-12">
            <img src="https://img.daisyui.com/images/profile/demo/batperson@192.webp" />
          </div>
        </div>
        <div className="avatar">
          <div className="w-12">
            <img src="https://img.daisyui.com/images/profile/demo/spiderperson@192.webp" />
          </div>
        </div>
        <div className="avatar">
          <div className="w-12">
            <img src="https://img.daisyui.com/images/profile/demo/averagebulk@192.webp" />
          </div>
        </div>
        <div className="avatar avatar-placeholder">
          <div className="bg-neutral text-neutral-content w-12">
            <span>+99</span>
          </div>
        </div>
      </div>
    </div>
  );
}
