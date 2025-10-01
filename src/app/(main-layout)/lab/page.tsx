"use client";

import { Button } from "@/components/ui/button";
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command } from "cmdk";
import { useEffect, useState } from "react";

export default function Lab() {
  const [open, setOpen] = useState(true);
  const [value, setValue] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    setOpen(Boolean(value));
  }, [value]);

  return (
    <div className="relative" suppressHydrationWarning>
      <h4>Lab</h4>

      {/* {value} */}
      <Popover>
        <PopoverTrigger asChild>
          <Button>Open</Button>
        </PopoverTrigger>
        <PopoverContent asChild align="start" className="p-0">
          <Command
            value={value}
            onValueChange={(val) => {
              setValue(val);
            }}
          >
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverAnchor>
                <div className="">
                  <Command.Input placeholder="Search..." className="w-full pt-2 pb-0 px-4" value={search} onValueChange={(e) => setSearch(e)} />
                  <Command.List className="p-4">
                    <Command.Empty>No results found.</Command.Empty>

                    <Command.Item>Apple</Command.Item>
                    <Command.Item>Orange</Command.Item>
                    <Command.Separator />
                    <Command.Item>Pear</Command.Item>
                    <Command.Item>Blueberry</Command.Item>

                    <Command.Item>Fish</Command.Item>
                  </Command.List>
                </div>
              </PopoverAnchor>
              <PopoverContent side="right" align="start" className="p-2">
                {value}
              </PopoverContent>
            </Popover>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}
