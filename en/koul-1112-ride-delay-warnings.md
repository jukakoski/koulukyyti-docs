### Punctuality estimate and delay messages

When this is on, the driver's acknowledgements are used to work out whether a ride is late, and an automatic message can be sent about the delay.

- **Threshold in minutes:** a message can be sent only when the acknowledgement is more than this many minutes late. The default is 10 minutes.
- **Location validation:** an acknowledgement counts only if the driver is close enough to the place. Without it, an acknowledgement made in the wrong place can cause a false notification.
- **Radius in meters:** how close to the place the driver must be. The default is 100 m.
