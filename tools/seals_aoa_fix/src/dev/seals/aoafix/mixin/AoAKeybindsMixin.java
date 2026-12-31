package dev.seals.aoafix.mixin;

import net.minecraft.client.KeyMapping;
import net.neoforged.neoforge.client.event.InputEvent;
import net.tslat.aoa3.client.AoAKeybinds;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.Shadow;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfo;

@Mixin(value = AoAKeybinds.class, remap = false)
public class AoAKeybindsMixin {
    @Shadow
    public static KeyMapping RESOURCE_GUI;

    @Shadow
    public static KeyMapping SKILL_GUI;

    @Shadow
    public static KeyMapping ADVENT_GUI;

    @Shadow
    public static KeyMapping ABILITY_ACTION;

    @Inject(method = "onKeyDown", at = @At("HEAD"), cancellable = true, remap = false)
    private static void seals$guardNullKeybinds(InputEvent.Key event, CallbackInfo ci) {
        if (RESOURCE_GUI == null || SKILL_GUI == null || ADVENT_GUI == null || ABILITY_ACTION == null) {
            ci.cancel();
        }
    }
}
