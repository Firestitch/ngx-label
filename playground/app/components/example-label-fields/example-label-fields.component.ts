import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

import { NgTemplateOutlet } from '@angular/common';
import { MatButtonToggleModule } from '@angular/material/button-toggle';

import { FsLabelFieldComponent } from '../../../../src/app/components/label-field/label-field.component';
import { FsLabelFieldsComponent } from '../../../../src/app/components/label-fields/label-fields.component';
import { FsLabelMessageComponent } from '../../../../src/app/components/label-message/label-message.component';
import { FsLabelComponent } from '../../../../src/app/components/label/label.component';


// What a record's card shows, each with the hint it may carry
const Fields: { label: string; value: string; hint: string }[] = [
  { label: 'Client', value: '5bet', hint: '' },
  { label: 'Market', value: 'Australia', hint: 'From the ad sets\' countries' },
  { label: 'Ad account', value: '5B AU 03', hint: '' },
  { label: 'Daily budget', value: '$1,200.00', hint: 'Set in Meta and read every hour, so a change there shows here within the hour' },
  { label: 'Status', value: 'Active', hint: '' },
  { label: 'Started', value: 'Nov 12, 2026', hint: 'The first day it spent' },
];


/**
 * Today's fields next to the same fields in an fs-label-fields, in a box padded
 * 20px like fs-card, so the space under the last field can be compared. The
 * controls change both boxes at once: stacked or in a wrapping row, which
 * fields carry a hint, and the box's width (narrow makes a row wrap).
 */
@Component({
  selector: 'example-label-fields',
  templateUrl: './example-label-fields.component.html',
  styleUrls: ['./example-label-fields.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    NgTemplateOutlet,
    MatButtonToggleModule,
    FsLabelComponent,
    FsLabelFieldComponent,
    FsLabelFieldsComponent,
    FsLabelMessageComponent,
  ],
})
export class ExampleLabelFieldsComponent {

  public layout = signal<'column' | 'row'>('row');
  public hints = signal<'none' | 'some' | 'last'>('some');
  public width = signal<'wide' | 'narrow'>('wide');

  public fields = computed(() => Fields.map((field, index) => ({
    ...field,
    hint: this._showsHint(index, field.hint) ? (field.hint || 'A hint under the last field') : '',
  })));

  private _showsHint(index: number, hint: string): boolean {
    switch (this.hints()) {
      case 'some':
        return !!hint;
      case 'last':
        return index === Fields.length - 1;
      default:
        return false;
    }
  }

}
