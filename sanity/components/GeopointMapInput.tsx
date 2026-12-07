"use client";

import {Box, Button, Card, Flex, Spinner, Stack, Text} from "@sanity/ui";
import {lazy, Suspense, useState} from "react";
import {type ObjectInputProps, set, unset, useFormValue} from "sanity";
import {geocodeAddress} from "../lib/geocode";

// Leaflet needs `window`, so load the map only in the browser.
const GeopointMapPicker = lazy(() => import("./GeopointMapPicker"));

type Geopoint = {_type?: "geopoint"; lat?: number; lng?: number};

const round = (n: number) => Math.round(n * 1e6) / 1e6;

/**
 * Studio input for a `geopoint` field: click the map (or drag the pin) to place it,
 * or fill it from the document's `address` field.
 */
export function GeopointMapInput(props: ObjectInputProps<Geopoint>) {
  const {value, onChange, readOnly} = props;
  const address = useFormValue(["address"]) as string | undefined;
  const [status, setStatus] = useState<{tone: "critical" | "positive"; message: string} | null>(null);
  const [looking, setLooking] = useState(false);
  const [focusKey, setFocusKey] = useState(0);

  const point =
    typeof value?.lat === "number" && typeof value?.lng === "number"
      ? {lat: value.lat, lng: value.lng}
      : undefined;

  const place = (lat: number, lng: number) => {
    if (readOnly) return;
    onChange(set({_type: "geopoint", lat: round(lat), lng: round(lng)}));
  };

  const findAddress = async () => {
    if (!address?.trim()) return;
    setLooking(true);
    setStatus(null);
    try {
      const result = await geocodeAddress(address);
      if (!result) {
        setStatus({tone: "critical", message: "Couldn't find that address. Click the map to place the pin instead."});
        return;
      }
      place(result.lat, result.lng);
      setFocusKey((k) => k + 1);
      setStatus({tone: "positive", message: `Placed at: ${result.label}. Drag the pin if it's slightly off.`});
    } catch {
      setStatus({tone: "critical", message: "Address lookup isn't working right now. Click the map to place the pin instead."});
    } finally {
      setLooking(false);
    }
  };

  return (
    <Stack space={3}>
      <Flex gap={2} wrap="wrap">
        <Button
          text={looking ? "Finding…" : "Find pin from address"}
          mode="ghost"
          disabled={readOnly || looking || !address?.trim()}
          onClick={findAddress}
        />
        {point && (
          <Button text="Remove pin" mode="bleed" tone="critical" disabled={readOnly} onClick={() => onChange(unset())} />
        )}
      </Flex>
      {status && (
        <Card padding={3} radius={2} tone={status.tone}>
          <Text size={1}>{status.message}</Text>
        </Card>
      )}
      <Suspense
        fallback={
          <Box padding={4}>
            <Spinner />
          </Box>
        }
      >
        <GeopointMapPicker value={point} focusKey={focusKey} onPick={({lat, lng}) => place(lat, lng)} />
      </Suspense>
      <Text size={1} muted>
        {point
          ? `Pin at ${point.lat}, ${point.lng}. Click the map or drag the pin to move it.`
          : "No pin yet. Click the map to place one, or use the address above."}
      </Text>
    </Stack>
  );
}
