"use client";

import { DeviceIcon, PhoneIcon } from "../icons";
import { useFetch } from "@/lib/hooks/useFetch";
import { getActiveDevices, logoutDevice, type Device } from "@/lib/api/settings";

export default function SecurityDevicesCard() {
  const { data: devices, setData } = useFetch(getActiveDevices, []);

  function handleLogout(device: Device) {
    if (!devices) return;
    setData(devices.filter((d) => d.id !== device.id));
    logoutDevice(device.id);
  }

  return (
    <div className="flex w-full flex-1 flex-col gap-4 rounded-2xl border border-[rgba(36,143,52,0.2)] bg-white p-5 lg:p-[28px_32px]">
      <h2 className="font-poppins text-base font-medium text-text-primary">Təhlükəsizlik</h2>
      <div className="flex flex-col gap-5">
        {devices?.map((device) => (
          <div
            key={device.id}
            className={`flex items-center justify-between gap-4 rounded-xl border p-4 ${
              device.isCurrent ? "border-brand-green bg-brand-green-hover" : "border-border-light bg-panel-bg"
            }`}
          >
            <div className="flex items-center gap-3">
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                  device.isCurrent ? "bg-brand-green text-white" : "bg-[#F2F7FD] text-text-secondary"
                }`}
              >
                {device.os.toLowerCase() === "macos" ? (
                  <DeviceIcon className="h-5 w-5" />
                ) : (
                  <PhoneIcon className="h-5 w-5" />
                )}
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="font-poppins text-sm font-medium text-text-primary">{device.name}</span>
                <span className="font-open-sans text-xs text-text-secondary">
                  {device.os} · {device.location} · {device.activity}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleLogout(device)}
              className={`shrink-0 font-poppins text-sm font-medium ${
                device.isCurrent ? "text-error" : "text-text-secondary"
              }`}
            >
              Çıxış et
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
