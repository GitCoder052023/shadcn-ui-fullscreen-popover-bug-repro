import { useRef, useState } from "react"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"

import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select"

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const enterFullscreen = () => {
    containerRef.current?.requestFullscreen()
    setIsFullscreen(true)
  }

  const exitFullscreen = () => {
    document.exitFullscreen()
    setIsFullscreen(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div
        ref={containerRef}
        className="w-[600px] h-[400px] rounded-lg border bg-white flex flex-col items-center justify-center gap-6 p-6 relative"
      >
        {isFullscreen && (
          <button
            onClick={exitFullscreen}
            className="absolute top-4 right-4 px-3 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 text-sm"
          >
            Exit Fullscreen
          </button>
        )}

        <h1 className="text-xl font-semibold">Fullscreen + shadcn/ui Bug Reproduction</h1>

        {/* Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger className="px-4 py-2 bg-black text-white rounded">
            Open Dropdown
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-40">
            <DropdownMenuItem onClick={() => console.log("Item 1")}>
              Item 1
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => console.log("Item 2")}>
              Item 2
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Select */}
        <Select>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select an option" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="one">Option One</SelectItem>
            <SelectItem value="two">Option Two</SelectItem>
            <SelectItem value="three">Option Three</SelectItem>
          </SelectContent>
        </Select>

        {/* Button to trigger fullscreen */}
        {!isFullscreen && (
          <button
            onClick={enterFullscreen}
            className="px-4 py-2 bg-red-600 text-white rounded"
          >
            Enter Fullscreen
          </button>
        )}
      </div>
    </div>
  )
}