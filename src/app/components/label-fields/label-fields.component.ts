import { ChangeDetectionStrategy, Component, input, ViewEncapsulation } from '@angular/core';


/**
 * A group of fs-label-fields that owns the space between them.
 *
 * On its own, each field holds 24px under itself so the next one has room. In a
 * group that space goes between the fields instead, so the last field (or the
 * last line of a wrapping row) ends flush and whatever holds the group, a card
 * or a dialog, gives the only space under it. A hint still sits under its own
 * field and pushes the next one down; the space after it is the same 24px.
 *
 * `layout` is 'column' (one field under the next) or 'row' (side by side,
 * 40px apart, wrapping onto new lines 24px apart, tops aligned).
 */
@Component({
  selector: 'fs-label-fields',
  templateUrl: './label-fields.component.html',
  styleUrls: ['./label-fields.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  standalone: true,
  host: {
    '[class.fs-label-fields-row]': 'layout() === \'row\'',
  },
})
export class FsLabelFieldsComponent {

  public layout = input<'column' | 'row'>('column');

}
